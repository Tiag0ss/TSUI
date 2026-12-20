import { useMemo, useState } from 'react';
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

export function DataGrid<T extends { id: string }>({
  columns,
  rows,
  pageSize = 8,
  searchPlaceholder = 'Search',
  getSearchText,
  groupBy,
  onRowsChange,
  virtualize = false,
}: {
  columns: Array<TableColumn<T>>;
  rows: T[];
  pageSize?: number;
  searchPlaceholder?: string;
  getSearchText?: (row: T) => string;
  groupBy?: (row: T) => string;
  onRowsChange?: (rows: T[]) => void;
  virtualize?: boolean;
}) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [hidden, setHidden] = useState<string[]>([]);
  const [groupDir, setGroupDir] = useState<'asc' | 'desc'>('asc');

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const next = needle
      ? rows.filter((row) => (getSearchText?.(row) ?? JSON.stringify(row)).toLowerCase().includes(needle))
      : rows;
    if (!groupBy) return next;
    return [...next].sort((a, b) => {
      const left = groupBy(a);
      const right = groupBy(b);
      if (left === right) return 0;
      return (left < right ? -1 : 1) * (groupDir === 'asc' ? 1 : -1);
    });
  }, [getSearchText, groupBy, groupDir, query, rows]);

  const visibleColumns = columns.filter((column) => !hidden.includes(column.id));
  const pages = pageCount(filtered.length, pageSize);
  const current = Math.min(page, pages);
  const visible = virtualize ? filtered : paginate(filtered, current, pageSize);

  const groupedRows = useMemo(() => {
    if (!groupBy) return visible;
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
  }, [groupBy, visible]);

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
        <span className="tsui-hint">{filtered.length} rows</span>
        {groupBy ? (
          <Button size="sm" variant="ghost" onClick={() => setGroupDir((value) => (value === 'asc' ? 'desc' : 'asc'))}>
            Group {groupDir}
          </Button>
        ) : null}
        <details className="tsui-datagrid-columns">
          <summary>Columns</summary>
          {columns.map((column) => (
            <label key={column.id}>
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
          ))}
        </details>
      </div>
      <Table
        columns={displayColumns}
        rows={groupBy ? groupedRows : visible}
        selectable
        selectedIds={selected}
        onSelectedIdsChange={(ids) => setSelected(ids.filter((id) => !id.startsWith('__group_')))}
        virtualize={virtualize}
        onCellChange={
          onRowsChange
            ? (row, columnId, value) => {
                if (row.id.startsWith('__group_')) return;
                onRowsChange(rows.map((item) => (item.id === row.id ? coerceValue(item, columnId, value) : item)));
              }
            : undefined
        }
      />
      {virtualize ? null : <Pagination page={current} count={pages} onChange={setPage} />}
    </div>
  );
}
