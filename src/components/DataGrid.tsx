import { useMemo, useState } from 'react';
import {
  aggregateNumbers,
  ancestorTreeIds,
  collectTreeRows,
  flattenTreeRows,
  formatAggregate,
  matchingTreeIds,
  type GridAggregate,
} from '../lib/grid';
import { pageCount, paginate } from '../lib/pagination';
import { Button } from './Button';
import { Pagination } from './Pagination';
import { Table, type TableColumn } from './Table';
import { TextBox } from './TextBox';

function coerceValue<T>(row: T, columnId: string, value: string): T {
  const current = (row as Record<string, unknown>)[columnId];
  const next = typeof current === 'number' && value.trim() !== '' && !Number.isNaN(Number(value)) ? Number(value) : value;
  return { ...row, [columnId]: next };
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
  searchPlaceholder = 'Search',
  getSearchText,
  groupBy,
  onRowsChange,
  virtualize = false,
  getChildren,
  aggregations,
  defaultExpandedIds,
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
}) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [hidden, setHidden] = useState<string[]>([]);
  const [groupDir, setGroupDir] = useState<'asc' | 'desc'>('asc');
  const [pins, setPins] = useState<Partial<Record<string, 'left' | 'right' | ''>>>(() =>
    Object.fromEntries(columns.filter((column) => column.pin).map((column) => [column.id, column.pin])),
  );
  const [expanded, setExpanded] = useState(() => new Set(defaultExpandedIds ?? []));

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

  const visibleColumns = columns
    .filter((column) => !hidden.includes(column.id))
    .map((column) => ({ ...column, pin: pins[column.id] || column.pin }));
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

  const cyclePin = (id: string) => {
    setPins((currentPins) => {
      const value = currentPins[id] ?? columns.find((column) => column.id === id)?.pin ?? '';
      const next = value === 'left' ? 'right' : value === 'right' ? '' : 'left';
      return { ...currentPins, [id]: next };
    });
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
        <TextBox
          value={query}
          placeholder={searchPlaceholder}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
        />
        <span className="tsui-hint">{getChildren ? treeRows.length : filteredRoots.length} rows</span>
        {groupBy && !getChildren ? (
          <Button size="sm" variant="ghost" onClick={() => setGroupDir((value) => (value === 'asc' ? 'desc' : 'asc'))}>
            Group {groupDir}
          </Button>
        ) : null}
        <details className="tsui-datagrid-columns">
          <summary>Columns</summary>
          {columns.map((column) => {
            const pin = pins[column.id] ?? column.pin ?? '';
            return (
              <div key={column.id} className="tsui-datagrid-column">
                <label>
                  <input
                    type="checkbox"
                    checked={!hidden.includes(column.id)}
                    onChange={() =>
                      setHidden((currentHidden) =>
                        currentHidden.includes(column.id)
                          ? currentHidden.filter((id) => id !== column.id)
                          : [...currentHidden, column.id],
                      )
                    }
                  />
                  {typeof column.header === 'string' ? column.header : column.id}
                </label>
                <button type="button" className="tsui-datagrid-pin" onClick={() => cyclePin(column.id)}>
                  {pin === 'left' ? 'Pinned left' : pin === 'right' ? 'Pinned right' : 'Pin'}
                </button>
              </div>
            );
          })}
        </details>
      </div>
      <Table
        columns={displayColumns}
        rows={groupBy && !getChildren ? groupedRows : visible}
        selectable
        selectedIds={selected}
        onSelectedIdsChange={(ids) => setSelected(ids.filter((id) => !id.startsWith('__group_')))}
        isRowSelectable={(row) => !row.id.startsWith('__group_')}
        virtualize={virtualize}
        footer={footer}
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
      {virtualize ? null : <Pagination page={current} count={pages} onChange={setPage} />}
    </div>
  );
}
