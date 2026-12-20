import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type UIEvent } from 'react';
import { cx } from '../lib/cx';
import { parseColumnWidth, sanitizeHiddenColumnIds, toggleHiddenColumnIds } from '../lib/grid';
import {
  defaultTablePreferences,
  readTablePreferences,
  sanitizeTablePreferences,
  writeTablePreferences,
  type TablePreferences,
  type TableSort,
} from '../lib/tablePreferences';
import { visibleWindow } from '../lib/virtual';
import { Checkbox } from './Checkbox';
import { DataGrid } from './DataGrid';
import {
  TableColumnPicker,
  TableDensityToggle,
  type TableDensity,
  type TableLabels,
} from './TableToolbar';
import { TextBox } from './TextBox';

export type { TableDensity, TableLabels };
export type { TablePreferences, TableSort };

export type TableColumn<T> = {
  id: string;
  header: ReactNode;
  accessor: (row: T) => ReactNode;
  sortValue?: (row: T) => string | number;
  align?: 'left' | 'center' | 'right';
  width?: string;
  editable?: boolean;
  editValue?: (row: T) => string;
  exportValue?: (row: T) => string;
  pin?: 'left' | 'right';
  hideable?: boolean;
};

export type TableRowMeta = {
  depth?: number;
  expandable?: boolean;
  expanded?: boolean;
  onToggle?: () => void;
};

function pinStyle(
  column: TableColumn<unknown> | undefined,
  columns: Array<TableColumn<unknown>>,
  selectable: boolean,
  kind: 'th' | 'td',
): CSSProperties | undefined {
  if (!column?.pin) return undefined;
  const width = parseColumnWidth(column.width);
  if (column.pin === 'left') {
    let left = selectable ? 36 : 0;
    for (const item of columns) {
      if (item.id === column.id) break;
      if (item.pin === 'left') left += parseColumnWidth(item.width);
    }
    return { position: 'sticky', left, minWidth: width, zIndex: kind === 'th' ? 3 : 1 };
  }
  let right = 0;
  for (let index = columns.length - 1; index >= 0; index -= 1) {
    const item = columns[index]!;
    if (item.id === column.id) break;
    if (item.pin === 'right') right += parseColumnWidth(item.width);
  }
  return { position: 'sticky', right, minWidth: width, zIndex: kind === 'th' ? 3 : 1 };
}

export function TableView<T extends { id: string }>({
  columns,
  rows,
  emptyMessage,
  selectable = false,
  selectedIds,
  onSelectedIdsChange,
  onRowClick,
  onCellChange,
  growing = false,
  growStep = 10,
  virtualize = false,
  height = 360,
  rowHeight,
  density = 'comfy',
  toolbar,
  sort: sortProp,
  onSortChange,
  getRowMeta,
  footer,
  isRowSelectable,
  onColumnResize,
  onColumnResizeEnd,
  labels,
}: {
  columns: Array<TableColumn<T>>;
  rows: T[];
  emptyMessage?: ReactNode;
  selectable?: boolean;
  selectedIds?: string[];
  onSelectedIdsChange?: (ids: string[]) => void;
  onRowClick?: (row: T) => void;
  onCellChange?: (row: T, columnId: string, value: string) => void;
  growing?: boolean;
  growStep?: number;
  virtualize?: boolean;
  height?: number;
  rowHeight?: number;
  density?: TableDensity;
  toolbar?: ReactNode;
  sort?: TableSort | null;
  onSortChange?: (sort: TableSort | null) => void;
  getRowMeta?: (row: T) => TableRowMeta | undefined;
  footer?: Partial<Record<string, ReactNode>>;
  isRowSelectable?: (row: T) => boolean;
  onColumnResize?: (columnId: string, width: number) => void;
  onColumnResizeEnd?: (columnId: string, width: number) => void;
  labels?: TableLabels;
}) {
  const resolvedRowHeight = rowHeight ?? (density === 'compact' ? 32 : 42);
  const [internalSort, setInternalSort] = useState<TableSort | null>(null);
  const sort = sortProp !== undefined ? sortProp : internalSort;
  const setSort = (next: TableSort | null | ((current: TableSort | null) => TableSort | null)) => {
    const value = typeof next === 'function' ? next(sort) : next;
    if (sortProp === undefined) setInternalSort(value);
    onSortChange?.(value);
  };
  const [internalSelected, setInternalSelected] = useState<string[]>([]);
  const [grown, setGrown] = useState(growStep);
  const [scrollTop, setScrollTop] = useState(0);
  const [editing, setEditing] = useState<{ id: string; columnId: string; value: string } | null>(null);
  const selected = selectedIds ?? internalSelected;
  const setSelected = onSelectedIdsChange ?? setInternalSelected;
  const typedColumns = columns as Array<TableColumn<unknown>>;
  const hasLeftPin = columns.some((column) => column.pin === 'left');

  const sorted = useMemo(() => {
    if (!sort) return rows;
    const column = columns.find((item) => item.id === sort.id);
    if (!column?.sortValue) return rows;
    return [...rows].sort((a, b) => {
      const left = column.sortValue!(a);
      const right = column.sortValue!(b);
      if (left < right) return sort.dir === 'asc' ? -1 : 1;
      if (left > right) return sort.dir === 'asc' ? 1 : -1;
      return 0;
    });
  }, [columns, rows, sort]);

  const limited = growing ? sorted.slice(0, grown) : sorted;
  const windowed = virtualize ? visibleWindow(scrollTop, height, resolvedRowHeight, limited.length) : { start: 0, end: limited.length, top: 0, bottom: 0 };
  const visible = limited.slice(windowed.start, windowed.end);

  const toggleSort = (column: TableColumn<T>) => {
    if (!column.sortValue) return;
    setSort((current) => {
      if (!current || current.id !== column.id) return { id: column.id, dir: 'asc' };
      if (current.dir === 'asc') return { id: column.id, dir: 'desc' };
      return null;
    });
  };

  const toggleRow = (id: string) => {
    setSelected(selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]);
  };

  const selectableRows = limited.filter((row) => isRowSelectable?.(row) ?? true);
  const allSelected = selectableRows.length > 0 && selectableRows.every((row) => selected.includes(row.id));
  const colSpan = columns.length + (selectable ? 1 : 0);

  const onScroll = (event: UIEvent<HTMLDivElement>) => {
    if (virtualize) setScrollTop(event.currentTarget.scrollTop);
  };

  const commitEdit = () => {
    if (!editing || !onCellChange) {
      setEditing(null);
      return;
    }
    const row = rows.find((item) => item.id === editing.id);
    if (row) onCellChange(row, editing.columnId, editing.value);
    setEditing(null);
  };

  return (
    <div className="tsui-table-block">
      {toolbar}
      <div className={cx('tsui-table-wrap', virtualize && 'is-virtual')} style={virtualize ? { maxHeight: height } : undefined} onScroll={onScroll}>
        <table className={cx('tsui-table', density === 'compact' && 'is-compact')}>
          <thead>
            <tr>
              {selectable ? (
                <th className={cx('tsui-table-check', hasLeftPin && 'is-pinned')} style={hasLeftPin ? { position: 'sticky', left: 0, zIndex: 3 } : undefined}>
                  <Checkbox
                    checked={allSelected}
                    indeterminate={selected.length > 0 && !allSelected}
                    aria-label={labels?.selectAll ?? 'Select all'}
                    onChange={() => setSelected(allSelected ? [] : selectableRows.map((row) => row.id))}
                  />
                </th>
              ) : null}
              {columns.map((column) => (
                <th
                  key={column.id}
                  className={cx(column.pin && 'is-pinned', column.pin === 'left' && 'is-pin-left', column.pin === 'right' && 'is-pin-right')}
                  style={{ width: column.width, textAlign: column.align ?? 'start', ...pinStyle(column as TableColumn<unknown>, typedColumns, selectable, 'th') }}
                  aria-sort={column.sortValue ? (sort?.id === column.id ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none') : undefined}
                >
                  {column.sortValue ? (
                    <button type="button" className="tsui-table-sort" onClick={() => toggleSort(column)}>
                      {column.header}
                      {sort?.id === column.id ? (sort.dir === 'asc' ? ' ↑' : ' ↓') : ''}
                    </button>
                  ) : (
                    column.header
                  )}
                  {onColumnResize ? (
                    <span
                      className="tsui-table-resize"
                      role="separator"
                      tabIndex={0}
                      aria-orientation="vertical"
                      aria-label={labels?.resizeColumn ?? 'Resize column'}
                      onMouseDown={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        const startX = event.clientX;
                        const startWidth = (event.currentTarget.parentElement as HTMLElement).getBoundingClientRect().width;
                        const onMove = (move: MouseEvent) => onColumnResize(column.id, Math.max(72, startWidth + move.clientX - startX));
                        const onUp = (up: MouseEvent) => {
                          window.removeEventListener('mousemove', onMove);
                          window.removeEventListener('mouseup', onUp);
                          onColumnResizeEnd?.(column.id, Math.max(72, startWidth + up.clientX - startX));
                        };
                        window.addEventListener('mousemove', onMove);
                        window.addEventListener('mouseup', onUp);
                      }}
                      onKeyDown={(event) => {
                        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                        event.preventDefault();
                        const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
                        const grow = rtl ? event.key === 'ArrowLeft' : event.key === 'ArrowRight';
                        const startWidth = (event.currentTarget.parentElement as HTMLElement).getBoundingClientRect().width;
                        const next = Math.max(72, Math.min(1400, startWidth + (grow ? 16 : -16)));
                        onColumnResize(column.id, next);
                        onColumnResizeEnd?.(column.id, next);
                      }}
                    />
                  ) : null}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr>
                <td colSpan={colSpan} className="tsui-table-empty">
                  {emptyMessage ?? labels?.empty ?? 'No rows'}
                </td>
              </tr>
            ) : (
              <>
                {windowed.top ? (
                  <tr aria-hidden="true">
                    <td colSpan={colSpan} style={{ height: windowed.top, padding: 0, border: 0 }} />
                  </tr>
                ) : null}
                {visible.map((row) => {
                  const meta = getRowMeta?.(row);
                  return (
                    <tr
                      key={row.id}
                      className={cx(selected.includes(row.id) && 'is-selected', onRowClick && 'is-clickable', meta?.depth ? 'is-tree-child' : undefined)}
                      style={virtualize ? { height: resolvedRowHeight } : undefined}
                      onClick={() => onRowClick?.(row)}
                    >
                      {selectable ? (
                        <td
                          className={cx('tsui-table-check', hasLeftPin && 'is-pinned')}
                          style={hasLeftPin ? { position: 'sticky', left: 0, zIndex: 1 } : undefined}
                          onClick={(event) => event.stopPropagation()}
                        >
                          {(isRowSelectable?.(row) ?? true) ? (
                            <Checkbox
                              checked={selected.includes(row.id)}
                              aria-label={(labels?.selectRow ?? 'Select {id}').replace('{id}', row.id)}
                              onChange={() => toggleRow(row.id)}
                            />
                          ) : null}
                        </td>
                      ) : null}
                      {columns.map((column, columnIndex) => {
                        const isEditing = editing?.id === row.id && editing.columnId === column.id;
                        const showTree = Boolean(meta) && columnIndex === 0;
                        return (
                          <td
                            key={column.id}
                            className={cx(column.pin && 'is-pinned', column.pin === 'left' && 'is-pin-left', column.pin === 'right' && 'is-pin-right')}
                            style={{ textAlign: column.align ?? 'start', ...pinStyle(column as TableColumn<unknown>, typedColumns, selectable, 'td') }}
                            onDoubleClick={(event) => {
                              if (!column.editable || !onCellChange) return;
                              event.stopPropagation();
                              setEditing({
                                id: row.id,
                                columnId: column.id,
                                value: column.editValue?.(row) ?? String(column.sortValue?.(row) ?? ''),
                              });
                            }}
                          >
                            {isEditing ? (
                              <TextBox
                                value={editing.value}
                                autoFocus
                                onClick={(event) => event.stopPropagation()}
                                onChange={(event) => setEditing({ ...editing, value: event.target.value })}
                                onBlur={commitEdit}
                                onKeyDown={(event) => {
                                  if (event.key === 'Enter') commitEdit();
                                  if (event.key === 'Escape') setEditing(null);
                                }}
                              />
                            ) : showTree ? (
                              <span className="tsui-table-tree" style={{ paddingLeft: `${(meta?.depth ?? 0) * 1.1}rem` }}>
                                {meta?.expandable ? (
                                  <button
                                    type="button"
                                    className="tsui-table-tree-toggle"
                                    aria-label={meta.expanded ? (labels?.collapse ?? 'Collapse') : (labels?.expand ?? 'Expand')}
                                    onClick={(event) => {
                                      event.stopPropagation();
                                      meta.onToggle?.();
                                    }}
                                  >
                                    {meta.expanded ? '▾' : '▸'}
                                  </button>
                                ) : (
                                  <span className="tsui-table-tree-toggle" />
                                )}
                                {column.accessor(row)}
                              </span>
                            ) : (
                              column.accessor(row)
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
                {windowed.bottom ? (
                  <tr aria-hidden="true">
                    <td colSpan={colSpan} style={{ height: windowed.bottom, padding: 0, border: 0 }} />
                  </tr>
                ) : null}
              </>
            )}
          </tbody>
          {footer ? (
            <tfoot>
              <tr>
                {selectable ? <td className={cx('tsui-table-check', hasLeftPin && 'is-pinned')} /> : null}
                {columns.map((column) => (
                  <td
                    key={column.id}
                    className={cx(column.pin && 'is-pinned')}
                    style={{ textAlign: column.align ?? 'left', ...pinStyle(column as TableColumn<unknown>, typedColumns, selectable, 'td') }}
                  >
                    {footer[column.id] ?? ''}
                  </td>
                ))}
              </tr>
            </tfoot>
          ) : null}
        </table>
      </div>
      {growing && grown < sorted.length ? (
        <button type="button" className="tsui-table-more" onClick={() => setGrown((value) => value + growStep)}>
          More ({sorted.length - grown})
        </button>
      ) : null}
    </div>
  );
}

export type TableProps<T extends { id: string }> = {
  columns: Array<TableColumn<T>>;
  rows: T[];
  emptyMessage?: ReactNode;
  selectable?: boolean;
  selectedIds?: string[];
  onSelectedIdsChange?: (ids: string[]) => void;
  onRowClick?: (row: T) => void;
  onCellChange?: (row: T, columnId: string, value: string) => void;
  growing?: boolean;
  growStep?: number;
  virtualize?: boolean;
  height?: number;
  rowHeight?: number;
  getRowMeta?: (row: T) => TableRowMeta | undefined;
  footer?: Partial<Record<string, ReactNode>>;
  isRowSelectable?: (row: T) => boolean;
  onColumnResize?: (columnId: string, width: number) => void;
  density?: TableDensity;
  defaultDensity?: TableDensity;
  onDensityChange?: (density: TableDensity) => void;
  densityControl?: boolean;
  columnPicker?: boolean;
  hiddenColumnIds?: string[];
  defaultHiddenColumnIds?: string[];
  onHiddenColumnIdsChange?: (ids: string[]) => void;
  labels?: TableLabels;
  searchable?: boolean;
  pageSize?: number;
  searchPlaceholder?: string;
  getSearchText?: (row: T) => string;
  groupBy?: (row: T) => string;
  onRowsChange?: (rows: T[]) => void;
  getChildren?: (row: T) => T[] | undefined;
  aggregations?: Partial<Record<string, import('../lib/grid').GridAggregate>>;
  defaultExpandedIds?: string[];
  exportable?: boolean;
  persistKey?: string;
  preferences?: TablePreferences;
  defaultPreferences?: TablePreferences;
  onPreferencesChange?: (preferences: TablePreferences) => void;
};

function isGridTable<T extends { id: string }>(props: TableProps<T>) {
  return (
    props.searchable != null ||
    props.pageSize != null ||
    props.groupBy != null ||
    props.getChildren != null ||
    props.aggregations != null ||
    props.exportable != null ||
    props.onRowsChange != null ||
    props.defaultExpandedIds != null ||
    props.getSearchText != null
  );
}

function columnPins<T>(columns: Array<TableColumn<T>>) {
  return Object.fromEntries(columns.filter((column) => column.pin).map((column) => [column.id, column.pin]));
}

export function Table<T extends { id: string }>(props: TableProps<T>) {
  const grid = isGridTable(props);
  const densityControl = props.densityControl ?? grid;
  const columnPicker = props.columnPicker ?? false;
  const columnIds = props.columns.map((column) => column.id);
  const hideable = (id: string) => props.columns.find((column) => column.id === id)?.hideable !== false;
  const fallback = defaultTablePreferences(columnIds, {
    hiddenColumnIds: props.defaultHiddenColumnIds,
    density: props.defaultDensity,
    pins: columnPins(props.columns),
  });
  const [internalPreferences, setInternalPreferences] = useState<TablePreferences>(() =>
    sanitizeTablePreferences(
      props.preferences ?? (props.persistKey ? readTablePreferences(props.persistKey) : null) ?? props.defaultPreferences,
      columnIds,
      hideable,
      fallback,
    ),
  );
  const persistTimer = useRef<number>(0);
  const pendingWrite = useRef<TablePreferences | null>(null);
  const persistKeyRef = useRef(props.persistKey);
  persistKeyRef.current = props.persistKey;
  const preferences = sanitizeTablePreferences(props.preferences ?? internalPreferences, columnIds, hideable, fallback);
  const density = props.density ?? preferences.density ?? 'comfy';
  const hiddenColumnIds = sanitizeHiddenColumnIds(
    columnIds,
    props.hiddenColumnIds ?? preferences.hiddenColumnIds ?? [],
    hideable,
  );

  useEffect(() => {
    return () => {
      window.clearTimeout(persistTimer.current);
      if (persistKeyRef.current && pendingWrite.current) writeTablePreferences(persistKeyRef.current, pendingWrite.current);
    };
  }, []);

  const commitPreferences = (patch: TablePreferences) => {
    const next = sanitizeTablePreferences({ ...preferences, ...patch }, columnIds, hideable, fallback);
    if (props.preferences == null) setInternalPreferences(next);
    props.onPreferencesChange?.(next);
    if (props.persistKey) {
      pendingWrite.current = next;
      window.clearTimeout(persistTimer.current);
      persistTimer.current = window.setTimeout(() => {
        writeTablePreferences(props.persistKey!, next);
        pendingWrite.current = null;
      }, 120);
    }
  };

  const setDensity = (next: TableDensity) => {
    commitPreferences({ density: next });
    props.onDensityChange?.(next);
  };

  const setHiddenColumnIds = (ids: string[]) => {
    const next = sanitizeHiddenColumnIds(columnIds, ids, hideable);
    commitPreferences({ hiddenColumnIds: next });
    props.onHiddenColumnIdsChange?.(next);
  };

  const toggleColumn = (columnId: string, hide: boolean) => {
    setHiddenColumnIds(toggleHiddenColumnIds(columnIds, hiddenColumnIds, columnId, hide, hideable));
  };

  const toolbar =
    densityControl || columnPicker ? (
      <div className="tsui-table-toolbar">
        {densityControl ? <TableDensityToggle density={density} onChange={setDensity} labels={props.labels} /> : null}
        {columnPicker ? (
          <TableColumnPicker
            columns={props.columns}
            hiddenColumnIds={hiddenColumnIds}
            onToggle={toggleColumn}
            labels={props.labels}
          />
        ) : null}
      </div>
    ) : null;

  if (grid) {
    return (
      <DataGrid
        columns={props.columns}
        rows={props.rows}
        pageSize={props.pageSize ?? 8}
        searchPlaceholder={props.searchPlaceholder}
        getSearchText={props.getSearchText}
        groupBy={props.groupBy}
        onRowsChange={props.onRowsChange}
        virtualize={props.virtualize}
        getChildren={props.getChildren}
        aggregations={props.aggregations}
        defaultExpandedIds={props.defaultExpandedIds}
        exportable={props.exportable ?? true}
        selectable={props.selectable ?? true}
        emptyMessage={props.emptyMessage}
        onRowClick={props.onRowClick}
        selectedIds={props.selectedIds}
        onSelectedIdsChange={props.onSelectedIdsChange}
        searchable={props.searchable ?? true}
        density={density}
        densityControl={densityControl}
        onDensityChange={setDensity}
        hiddenColumnIds={hiddenColumnIds}
        onHiddenColumnIdsChange={setHiddenColumnIds}
        labels={props.labels}
        rowHeight={props.rowHeight}
        columnPicker={props.columnPicker ?? true}
        columnOrder={preferences.columnOrder}
        onColumnOrderChange={(columnOrder) => commitPreferences({ columnOrder })}
        pins={preferences.pins}
        onPinsChange={(pins) => commitPreferences({ pins })}
        widths={preferences.widths}
        onWidthsChange={(widths) => commitPreferences({ widths })}
        sort={preferences.sort ?? null}
        onSortChange={(sort) => commitPreferences({ sort })}
      />
    );
  }

  const visibleColumns = props.columns.filter((column) => !hiddenColumnIds.includes(column.id));
  return (
    <TableView
      {...props}
      columns={visibleColumns}
      density={density}
      toolbar={toolbar}
      sort={preferences.sort ?? null}
      onSortChange={(sort) => commitPreferences({ sort })}
      labels={props.labels}
    />
  );
}
