import { useMemo, useState, type ReactNode, type UIEvent } from 'react';
import { cx } from '../lib/cx';
import { visibleWindow } from '../lib/virtual';
import { Checkbox } from './Checkbox';
import { TextBox } from './TextBox';

export type TableColumn<T> = {
  id: string;
  header: ReactNode;
  accessor: (row: T) => ReactNode;
  sortValue?: (row: T) => string | number;
  align?: 'left' | 'center' | 'right';
  width?: string;
  editable?: boolean;
  editValue?: (row: T) => string;
};

export function Table<T extends { id: string }>({
  columns,
  rows,
  emptyMessage = 'No rows',
  selectable = false,
  selectedIds,
  onSelectedIdsChange,
  onRowClick,
  onCellChange,
  growing = false,
  growStep = 10,
  virtualize = false,
  height = 360,
  rowHeight = 42,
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
}) {
  const [sort, setSort] = useState<{ id: string; dir: 'asc' | 'desc' } | null>(null);
  const [internalSelected, setInternalSelected] = useState<string[]>([]);
  const [grown, setGrown] = useState(growStep);
  const [scrollTop, setScrollTop] = useState(0);
  const [editing, setEditing] = useState<{ id: string; columnId: string; value: string } | null>(null);
  const selected = selectedIds ?? internalSelected;
  const setSelected = onSelectedIdsChange ?? setInternalSelected;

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
  const windowed = virtualize ? visibleWindow(scrollTop, height, rowHeight, limited.length) : { start: 0, end: limited.length, top: 0, bottom: 0 };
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

  const allSelected = limited.length > 0 && limited.every((row) => selected.includes(row.id));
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
      <div className={cx('tsui-table-wrap', virtualize && 'is-virtual')} style={virtualize ? { maxHeight: height } : undefined} onScroll={onScroll}>
        <table className="tsui-table">
          <thead>
            <tr>
              {selectable ? (
                <th className="tsui-table-check">
                  <Checkbox
                    checked={allSelected}
                    indeterminate={selected.length > 0 && !allSelected}
                    aria-label="Select all"
                    onChange={() => setSelected(allSelected ? [] : limited.map((row) => row.id))}
                  />
                </th>
              ) : null}
              {columns.map((column) => (
                <th key={column.id} style={{ width: column.width, textAlign: column.align ?? 'left' }}>
                  {column.sortValue ? (
                    <button type="button" className="tsui-table-sort" onClick={() => toggleSort(column)}>
                      {column.header}
                      {sort?.id === column.id ? (sort.dir === 'asc' ? ' ↑' : ' ↓') : ''}
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr>
                <td colSpan={colSpan} className="tsui-table-empty">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              <>
                {windowed.top ? (
                  <tr aria-hidden="true">
                    <td colSpan={colSpan} style={{ height: windowed.top, padding: 0, border: 0 }} />
                  </tr>
                ) : null}
                {visible.map((row) => (
                  <tr
                    key={row.id}
                    className={cx(selected.includes(row.id) && 'is-selected', onRowClick && 'is-clickable')}
                    style={virtualize ? { height: rowHeight } : undefined}
                    onClick={() => onRowClick?.(row)}
                  >
                    {selectable ? (
                      <td className="tsui-table-check" onClick={(event) => event.stopPropagation()}>
                        <Checkbox
                          checked={selected.includes(row.id)}
                          aria-label={`Select ${row.id}`}
                          onChange={() => toggleRow(row.id)}
                        />
                      </td>
                    ) : null}
                    {columns.map((column) => {
                      const isEditing = editing?.id === row.id && editing.columnId === column.id;
                      return (
                        <td
                          key={column.id}
                          style={{ textAlign: column.align ?? 'left' }}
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
                          ) : (
                            column.accessor(row)
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
                {windowed.bottom ? (
                  <tr aria-hidden="true">
                    <td colSpan={colSpan} style={{ height: windowed.bottom, padding: 0, border: 0 }} />
                  </tr>
                ) : null}
              </>
            )}
          </tbody>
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
