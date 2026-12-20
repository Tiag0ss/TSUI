import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  aggregateNumbers,
  ancestorTreeIds,
  collectTreeRows,
  flattenTreeRows,
  formatAggregate,
  matchingTreeIds,
  reconcileColumnOrder,
  sanitizeHiddenColumnIds,
  toggleHiddenColumnIds,
  type GridAggregate,
} from '../lib/grid';
import { downloadText, toCsv } from '../lib/csv';
import { pageCount, paginate } from '../lib/pagination';
import { Button } from './Button';
import { Pagination } from './Pagination';
import { TableView, type TableColumn } from './Table';
import type { TablePreferences, TableSort } from '../lib/tablePreferences';
import { TableColumnPicker, TableDensityToggle, type TableDensity, type TableLabels } from './TableToolbar';
import { TextBox } from './TextBox';

function coerceValue<T>(row: T, columnId: string, value: string): T {
  const current = (row as Record<string, unknown>)[columnId];
  const next = typeof current === 'number' && value.trim() !== '' && !Number.isNaN(Number(value)) ? Number(value) : value;
  return { ...row, [columnId]: next };
}

function resolvedPin<T>(column: TableColumn<T>, pins: TablePreferences['pins']) {
  const stored = pins?.[column.id];
  if (stored === 'left' || stored === 'right') return stored;
  if (stored === '') return undefined;
  return column.pin;
}

function numericValue<T>(row: T, column: TableColumn<T>): number | null {
  const raw = column.sortValue?.(row) ?? (row as Record<string, unknown>)[column.id];
  if (typeof raw === 'number' && Number.isFinite(raw)) return raw;
  if (typeof raw === 'string' && raw.trim() !== '' && !Number.isNaN(Number(raw))) return Number(raw);
  return null;
}

export function DataGrid<T extends { id: string }>({
  columns,
  rows,
  pageSize = 8,
  searchPlaceholder,
  getSearchText,
  groupBy,
  onRowsChange,
  virtualize = false,
  getChildren,
  aggregations,
  defaultExpandedIds,
  exportable = true,
  selectable = true,
  emptyMessage,
  onRowClick,
  selectedIds,
  onSelectedIdsChange,
  searchable = true,
  density = 'comfy',
  densityControl = true,
  onDensityChange,
  hiddenColumnIds,
  onHiddenColumnIdsChange,
  labels,
  rowHeight,
  columnPicker = true,
  columnOrder,
  onColumnOrderChange,
  pins: pinsProp,
  onPinsChange,
  widths: widthsProp,
  onWidthsChange,
  sort,
  onSortChange,
}: {
  columns: Array<TableColumn<T>>;
  rows: T[];
  pageSize?: number;
  searchPlaceholder?: string;
  getSearchText?: (row: T) => string;
  groupBy?: (row: T) => string;
  onRowsChange?: (rows: T[]) => void;
  virtualize?: boolean;
  getChildren?: (row: T) => T[] | undefined;
  aggregations?: Partial<Record<string, GridAggregate>>;
  defaultExpandedIds?: string[];
  exportable?: boolean;
  selectable?: boolean;
  emptyMessage?: ReactNode;
  onRowClick?: (row: T) => void;
  selectedIds?: string[];
  onSelectedIdsChange?: (ids: string[]) => void;
  searchable?: boolean;
  density?: TableDensity;
  densityControl?: boolean;
  onDensityChange?: (density: TableDensity) => void;
  hiddenColumnIds?: string[];
  onHiddenColumnIdsChange?: (ids: string[]) => void;
  labels?: TableLabels;
  rowHeight?: number;
  columnPicker?: boolean;
  columnOrder?: string[];
  onColumnOrderChange?: (order: string[]) => void;
  pins?: TablePreferences['pins'];
  onPinsChange?: (pins: NonNullable<TablePreferences['pins']>) => void;
  widths?: Record<string, number>;
  onWidthsChange?: (widths: Record<string, number>) => void;
  sort?: TableSort | null;
  onSortChange?: (sort: TableSort | null) => void;
}) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [internalSelected, setInternalSelected] = useState<string[]>([]);
  const selected = selectedIds ?? internalSelected;
  const setSelected = onSelectedIdsChange ?? setInternalSelected;
  const [internalHidden, setInternalHidden] = useState<string[]>([]);
  const hideable = (id: string) => columns.find((column) => column.id === id)?.hideable !== false;
  const hidden = sanitizeHiddenColumnIds(
    columns.map((column) => column.id),
    hiddenColumnIds ?? internalHidden,
    hideable,
  );
  const setHidden = (ids: string[]) => {
    const next = sanitizeHiddenColumnIds(
      columns.map((column) => column.id),
      ids,
      hideable,
    );
    if (hiddenColumnIds == null) setInternalHidden(next);
    onHiddenColumnIdsChange?.(next);
  };
  const [groupDir, setGroupDir] = useState<'asc' | 'desc'>('asc');
  const [internalPins, setInternalPins] = useState<Partial<Record<string, 'left' | 'right' | ''>>>(() =>
    Object.fromEntries(columns.filter((column) => column.pin).map((column) => [column.id, column.pin])),
  );
  const pins = pinsProp ?? internalPins;
  const [expanded, setExpanded] = useState(() => new Set(defaultExpandedIds ?? []));
  const [internalOrder, setInternalOrder] = useState(() => columns.map((column) => column.id));
  const order = columnOrder ?? internalOrder;
  const [internalWidths, setInternalWidths] = useState<Record<string, number>>({});
  const widths = widthsProp ?? internalWidths;
  const columnIds = columns.map((column) => column.id);

  const setOrder = (next: string[]) => {
    if (columnOrder == null) setInternalOrder(next);
    onColumnOrderChange?.(next);
  };
  const setPins = (next: Partial<Record<string, 'left' | 'right' | ''>>) => {
    if (pinsProp == null) setInternalPins(next);
    onPinsChange?.(next);
  };
  const setWidths = (next: Record<string, number>) => {
    if (widthsProp == null) setInternalWidths(next);
    onWidthsChange?.(next);
  };

  useEffect(() => {
    const next = reconcileColumnOrder(order, columnIds);
    if (next.join('\0') !== order.join('\0')) setOrder(next);
  }, [columnIds.join('\0')]);

  const needle = query.trim().toLowerCase();
  const matches = (row: T) => (getSearchText?.(row) ?? JSON.stringify(row)).toLowerCase().includes(needle);
  const searchIds = useMemo(
    () => (needle && getChildren ? matchingTreeIds(rows, getChildren, matches) : null),
    [getChildren, needle, rows],
  );
  const searchExpanded = useMemo(
    () => (needle && getChildren ? ancestorTreeIds(rows, getChildren, matches) : new Set<string>()),
    [getChildren, needle, rows],
  );
  const openIds = useMemo(() => new Set([...expanded, ...searchExpanded]), [expanded, searchExpanded]);

  const filteredRoots = useMemo(() => {
    if (!needle) return rows;
    if (!getChildren) return rows.filter(matches);
    return rows.filter((row) => searchIds?.has(row.id));
  }, [getChildren, matches, needle, rows, searchIds]);

  const grouped = useMemo(() => {
    if (!groupBy || getChildren) return filteredRoots;
    return [...filteredRoots].sort((a, b) => {
      const left = groupBy(a);
      const right = groupBy(b);
      if (left === right) return 0;
      return (left < right ? -1 : 1) * (groupDir === 'asc' ? 1 : -1);
    });
  }, [filteredRoots, getChildren, groupBy, groupDir]);

  const treeRows = useMemo(() => {
    const flat = flattenTreeRows(grouped, getChildren, openIds);
    if (!searchIds) return flat;
    return flat.filter((item) => searchIds.has(item.row.id));
  }, [getChildren, grouped, openIds, searchIds]);

  const orderedColumns = order
    .map((id) => columns.find((column) => column.id === id))
    .filter((column): column is TableColumn<T> => Boolean(column));
  const visibleColumns = (orderedColumns.length ? orderedColumns : columns)
    .filter((column) => !hidden.includes(column.id))
    .map((column) => ({
      ...column,
      pin: resolvedPin(column, pins),
      width: widths[column.id] ? `${widths[column.id]}px` : column.width,
    }));
  const pages = pageCount(treeRows.length, pageSize);
  const current = Math.min(page, pages);
  const visibleTree = virtualize ? treeRows : paginate(treeRows, current, pageSize);
  const visible = visibleTree.map((item) => item.row);
  const metaById = useMemo(() => new Map(treeRows.map((item) => [item.row.id, item])), [treeRows]);

  const groupedRows = useMemo(() => {
    if (!groupBy || getChildren) return visible;
    const next: T[] = [];
    let currentGroup = '';
    for (const row of visible) {
      const group = groupBy(row);
      if (group !== currentGroup) {
        currentGroup = group;
        next.push({ id: `__group_${group}` } as T);
      }
      next.push(row);
    }
    return next;
  }, [getChildren, groupBy, visible]);

  const displayColumns = useMemo(
    () =>
      visibleColumns.map((column, index) => ({
        ...column,
        accessor: (row: T) => {
          if (row.id.startsWith('__group_')) return index === 0 ? row.id.slice('__group_'.length) : '';
          return column.accessor(row);
        },
        editable: column.editable,
      })),
    [visibleColumns],
  );

  const footer = useMemo(() => {
    if (!aggregations) return undefined;
    const source = collectTreeRows(filteredRoots, getChildren).filter((row) => !needle || !getChildren || searchIds?.has(row.id));
    const next: Partial<Record<string, string>> = {};
    for (const column of visibleColumns) {
      const kind = aggregations[column.id];
      if (!kind) continue;
      const values = source.map((row) => numericValue(row, column)).filter((value): value is number => value != null);
      next[column.id] = formatAggregate(aggregateNumbers(kind === 'count' ? source.map(() => 1) : values, kind), kind);
    }
    return next;
  }, [aggregations, filteredRoots, getChildren, needle, searchIds, visibleColumns]);

  const moveColumn = (id: string, delta: number) => {
    const next = [...order];
    const index = next.indexOf(id);
    const target = index + delta;
    if (index < 0 || target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target]!, next[index]!];
    setOrder(next);
  };

  const exportCsv = () => {
    const source = collectTreeRows(filteredRoots, getChildren).filter((row) => !needle || !getChildren || searchIds?.has(row.id));
    const headers = visibleColumns.map((column) => (typeof column.header === 'string' ? column.header : column.id));
    const rowsCsv = source.map((row) =>
      visibleColumns.map((column) => column.exportValue?.(row) ?? String(column.sortValue?.(row) ?? '')),
    );
    downloadText('datagrid.csv', toCsv(headers, rowsCsv));
  };

  const cyclePin = (id: string) => {
    const column = columns.find((item) => item.id === id);
    const value = column ? (resolvedPin(column, pins) ?? '') : '';
    const next = value === 'left' ? 'right' : value === 'right' ? '' : 'left';
    setPins({ ...pins, [id]: next });
  };

  const replaceRow = (list: T[], rowId: string, columnId: string, value: string): T[] =>
    list.map((item) => {
      if (item.id === rowId) return coerceValue(item, columnId, value);
      const children = getChildren?.(item);
      if (!children?.length) return item;
      return { ...item, children: replaceRow(children, rowId, columnId, value) };
    });

  return (
    <div className="tsui-datagrid">
      <div className="tsui-datagrid-toolbar">
        {searchable ? (
          <TextBox
            value={query}
            placeholder={searchPlaceholder ?? labels?.search ?? 'Search'}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
          />
        ) : null}
        <span className="tsui-hint">
          {getChildren ? treeRows.length : filteredRoots.length} {labels?.rows ?? 'rows'}
        </span>
        {exportable ? (
          <Button size="sm" variant="ghost" onClick={exportCsv}>
            {labels?.export ?? 'Export'}
          </Button>
        ) : null}
        {groupBy && !getChildren ? (
          <Button size="sm" variant="ghost" onClick={() => setGroupDir((value) => (value === 'asc' ? 'desc' : 'asc'))}>
            {groupDir === 'asc' ? (labels?.groupAsc ?? 'Group asc') : (labels?.groupDesc ?? 'Group desc')}
          </Button>
        ) : null}
        <div className="tsui-table-toolbar-end">
          {densityControl ? <TableDensityToggle density={density} onChange={(next) => onDensityChange?.(next)} labels={labels} /> : null}
          {columnPicker ? (
            <TableColumnPicker
              columns={(orderedColumns.length ? orderedColumns : columns).map((column) => ({
                ...column,
                pin: resolvedPin(column, pins),
              }))}
              hiddenColumnIds={hidden}
              labels={labels}
              onToggle={(columnId, hide) =>
                setHidden(toggleHiddenColumnIds(columns.map((column) => column.id), hidden, columnId, hide, hideable))
              }
              onPin={cyclePin}
              onMove={moveColumn}
            />
          ) : null}
        </div>
      </div>
      <TableView
        columns={displayColumns}
        rows={groupBy && !getChildren ? groupedRows : visible}
        selectable={selectable}
        selectedIds={selected}
        onSelectedIdsChange={(ids) => setSelected(ids.filter((id) => !id.startsWith('__group_')))}
        isRowSelectable={(row) => !row.id.startsWith('__group_')}
        virtualize={virtualize}
        density={density}
        rowHeight={rowHeight}
        sort={sort}
        onSortChange={onSortChange}
        emptyMessage={emptyMessage}
        labels={labels}
        onRowClick={onRowClick}
        footer={footer}
        onColumnResize={(columnId, width) => setWidths({ ...widths, [columnId]: width })}
        onColumnResizeEnd={(columnId, width) => setWidths({ ...widths, [columnId]: width })}
        getRowMeta={
          getChildren
            ? (row) => {
                const meta = metaById.get(row.id);
                if (!meta) return undefined;
                return {
                  depth: meta.depth,
                  expandable: meta.hasChildren,
                  expanded: openIds.has(row.id),
                  onToggle: () =>
                    setExpanded((currentExpanded) => {
                      const next = new Set(currentExpanded);
                      if (next.has(row.id)) next.delete(row.id);
                      else next.add(row.id);
                      return next;
                    }),
                };
              }
            : undefined
        }
        onCellChange={
          onRowsChange
            ? (row, columnId, value) => {
                if (row.id.startsWith('__group_')) return;
                onRowsChange(replaceRow(rows, row.id, columnId, value));
              }
            : undefined
        }
      />
      {virtualize ? null : (
        <Pagination
          page={current}
          count={pages}
          onChange={setPage}
          labels={{ nav: labels?.pagination, previous: labels?.previous, next: labels?.next }}
        />
      )}
    </div>
  );
}
