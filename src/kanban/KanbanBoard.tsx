import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Checkbox } from '../components/Checkbox';
import { CheckboxGroup } from '../components/CheckboxGroup';
import { TextBox } from '../components/TextBox';
import { filterKanbanItems, initialKanbanFilterValues } from './filters';
import {
  moveKanbanItem,
  type KanbanColumn,
  type KanbanFilterDef,
  type KanbanFilterValues,
  type KanbanItem,
  type KanbanMovePayload,
} from './types';

export type KanbanBoardLabels = {
  columns?: string;
  allColumns?: string;
  visibleColumns?: (visible: number, total: number) => string;
  chooseColumns?: string;
  search?: string;
  all?: string;
  emptyColumns?: string;
};

export type KanbanBoardProps = {
  columns: KanbanColumn[];
  items: KanbanItem[];
  filters?: KanbanFilterDef[];
  showToolbar?: boolean;
  showColumnPicker?: boolean;
  canDrag?: (item: KanbanItem) => boolean;
  renderCard?: (item: KanbanItem) => ReactNode;
  onItemMove?: (payload: KanbanMovePayload) => void;
  onItemClick?: (item: KanbanItem) => void;
  onFilterChange?: (filterId: string, value: unknown, values: KanbanFilterValues) => void;
  onColumnVisibilityChange?: (hiddenColumnIds: string[], visibleColumnIds: string[]) => void;
  labels?: KanbanBoardLabels;
};

export function KanbanBoard({
  columns,
  items: itemsProp,
  filters = [],
  showToolbar = true,
  showColumnPicker = true,
  canDrag,
  renderCard,
  onItemMove,
  onItemClick,
  onFilterChange,
  onColumnVisibilityChange,
  labels,
}: KanbanBoardProps) {
  const [items, setItems] = useState(itemsProp);
  const [dragId, setDragId] = useState<string | null>(null);
  const [dragOverItemId, setDragOverItemId] = useState<string | null>(null);
  const [filterValues, setFilterValues] = useState<KanbanFilterValues>(() => initialKanbanFilterValues(filters));
  const [hiddenColumnIds, setHiddenColumnIds] = useState<string[]>([]);
  const [columnPickerOpen, setColumnPickerOpen] = useState(false);
  const columnPickerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setItems(itemsProp);
  }, [itemsProp]);

  useEffect(() => {
    setFilterValues(initialKanbanFilterValues(filters));
  }, [filters]);

  useEffect(() => {
    if (!columnPickerOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (columnPickerRef.current && target && !columnPickerRef.current.contains(target)) {
        setColumnPickerOpen(false);
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    return () => window.removeEventListener('mousedown', onPointerDown);
  }, [columnPickerOpen]);

  const setFilterValue = (filterId: string, value: unknown) => {
    setFilterValues((prev) => {
      const next = { ...prev, [filterId]: value as KanbanFilterValues[string] };
      onFilterChange?.(filterId, value, next);
      return next;
    });
  };

  const toggleColumnVisibility = (columnId: string, visible: boolean) => {
    setHiddenColumnIds((prev) => {
      const next = visible ? prev.filter((id) => id !== columnId) : [...new Set([...prev, columnId])];
      const visibleColumnIds = columns.filter((col) => !next.includes(col.id)).map((col) => col.id);
      onColumnVisibilityChange?.(next, visibleColumnIds);
      return next;
    });
  };

  const visibleColumns = columns.filter((col) => !hiddenColumnIds.includes(col.id));
  const filteredItems = useMemo(
    () => filterKanbanItems(items, filters, filterValues),
    [items, filters, filterValues]
  );
  const columnsPerRow = Math.min(Math.max(visibleColumns.length, 1), 6);
  const hiddenCount = columns.length - visibleColumns.length;

  const moveToColumn = (itemId: string, toColumnId: string, beforeItemId?: string | null) => {
    const from = items.find((item) => item.id === itemId);
    if (!from) return;
    if (canDrag && !canDrag(from)) return;
    let next = moveKanbanItem(items, itemId, toColumnId);
    if (beforeItemId) {
      const moving = next.find((item) => item.id === itemId);
      if (moving) {
        const without = next.filter((item) => item.id !== itemId);
        const colItems = without.filter((item) => item.columnId === toColumnId);
        const others = without.filter((item) => item.columnId !== toColumnId);
        const idx = colItems.findIndex((item) => item.id === beforeItemId);
        if (idx >= 0) colItems.splice(idx, 0, moving);
        else colItems.push(moving);
        next = [...others, ...colItems];
      }
    }
    setItems(next);
    const moved = next.find((item) => item.id === itemId);
    if (moved) {
      onItemMove?.({
        itemId,
        fromColumnId: from.columnId,
        toColumnId,
        beforeItemId: beforeItemId || null,
        item: moved,
        items: next,
      });
    }
  };

  const defaultCard = (item: KanbanItem) => (
    <>
      <h4 style={{ margin: '0 0 0.25rem', fontSize: '0.875rem' }}>{item.title}</h4>
      {item.subtitle ? (
        <p style={{ margin: '0 0 0.4rem', fontSize: '0.75rem', color: 'var(--tsui-muted)' }}>{item.subtitle}</p>
      ) : null}
      {item.badge ? <Badge>{item.badge}</Badge> : null}
    </>
  );

  return (
    <div className="tsui-kanban">
      {showToolbar ? (
        <div className="tsui-kanban-toolbar">
          {showColumnPicker && columns.length > 0 ? (
            <div ref={columnPickerRef} style={{ position: 'relative', minWidth: '10rem' }}>
              <span className="tsui-label">{labels?.columns ?? 'Columns'}</span>
              <Button variant="secondary" size="sm" onClick={() => setColumnPickerOpen((open) => !open)}>
                {hiddenCount === 0
                  ? labels?.allColumns ?? 'All columns'
                  : labels?.visibleColumns?.(visibleColumns.length, columns.length) ??
                    `${visibleColumns.length}/${columns.length} visible`}
              </Button>
              {columnPickerOpen ? (
                <div
                  role="dialog"
                  aria-label="Kanban column visibility"
                  className="tsui-card"
                  style={{ position: 'absolute', zIndex: 20, marginTop: '0.35rem', minWidth: '14rem', padding: '0.6rem' }}
                >
                  <p className="tsui-hint">{labels?.chooseColumns ?? 'Choose which columns to show'}</p>
                  <CheckboxGroup>
                    {columns.map((col) => (
                      <Checkbox
                        key={col.id}
                        label={col.label}
                        checked={!hiddenColumnIds.includes(col.id)}
                        onChange={(event) => toggleColumnVisibility(col.id, event.target.checked)}
                      />
                    ))}
                  </CheckboxGroup>
                </div>
              ) : null}
            </div>
          ) : null}

          {filters.map((def) => (
            <div key={def.id} style={{ minWidth: '12rem' }}>
              <span className="tsui-label">{def.label}</span>
              {def.type === 'search' ? (
                <TextBox
                  type="search"
                  placeholder={def.placeholder || labels?.search || 'Search'}
                  value={String(filterValues[def.id] ?? '')}
                  onChange={(event) => setFilterValue(def.id, event.target.value)}
                />
              ) : null}
              {def.type === 'select' ? (
                <select
                  className="tsui-select"
                  value={filterValues[def.id] == null || filterValues[def.id] === '' ? '' : String(filterValues[def.id])}
                  onChange={(event) => setFilterValue(def.id, event.target.value === '' ? null : event.target.value)}
                >
                  <option value="">{def.placeholder || labels?.all || 'All'}</option>
                  {(def.options || []).map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ) : null}
              {def.type === 'multiselect' ? (
                <select
                  multiple
                  className="tsui-select"
                  style={{ height: 'auto', minHeight: '2.25rem' }}
                  value={Array.isArray(filterValues[def.id]) ? (filterValues[def.id] as string[]) : []}
                  onChange={(event) => {
                    const selected = Array.from(event.target.selectedOptions).map((option) => option.value);
                    setFilterValue(def.id, selected);
                  }}
                >
                  {(def.options || []).map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ) : null}
              {def.type === 'toggle' ? (
                <Checkbox
                  label={def.placeholder || def.label}
                  checked={filterValues[def.id] === true}
                  onChange={(event) => setFilterValue(def.id, event.target.checked)}
                />
              ) : null}
            </div>
          ))}
        </div>
      ) : null}

      {visibleColumns.length === 0 ? (
        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--tsui-muted)' }}>
          {labels?.emptyColumns ?? 'No columns visible. Use Columns to show at least one.'}
        </div>
      ) : (
        <div
          className="tsui-kanban-board"
          style={{ gridTemplateColumns: `repeat(${columnsPerRow}, minmax(16rem, 1fr))` }}
        >
          {visibleColumns.map((col) => {
            const colItems = filteredItems.filter((item) => item.columnId === col.id);
            return (
              <div
                key={col.id}
                className="tsui-kanban-col"
                onDragOver={(event) => {
                  event.preventDefault();
                  event.dataTransfer.dropEffect = 'move';
                }}
                onDrop={(event) => {
                  event.preventDefault();
                  const id = event.dataTransfer.getData('text/plain') || dragId;
                  setDragId(null);
                  setDragOverItemId(null);
                  if (!id) return;
                  const current = items.find((item) => item.id === id);
                  if (!current || current.columnId === col.id) return;
                  moveToColumn(id, col.id);
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <strong style={col.color ? { color: col.color } : undefined}>{col.label}</strong>
                  <Badge>{colItems.length}</Badge>
                </div>
                {colItems.map((item) => {
                  const draggable = canDrag ? canDrag(item) : true;
                  return (
                    <div
                      key={item.id}
                      className={`tsui-kanban-card${dragOverItemId === item.id ? ' is-over' : ''}${
                        dragId === item.id ? ' is-dragging' : ''
                      }`}
                      draggable={draggable}
                      style={{ borderLeftColor: item.color || 'var(--tsui-border-strong)' }}
                      onDragStart={(event) => {
                        if (!draggable) {
                          event.preventDefault();
                          return;
                        }
                        event.dataTransfer.setData('text/plain', item.id);
                        event.dataTransfer.effectAllowed = 'move';
                        setDragId(item.id);
                      }}
                      onDragEnd={() => {
                        setDragId(null);
                        setDragOverItemId(null);
                      }}
                      onDragOver={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        setDragOverItemId(item.id);
                      }}
                      onDragLeave={() => setDragOverItemId(null)}
                      onDrop={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        const id = event.dataTransfer.getData('text/plain') || dragId;
                        setDragOverItemId(null);
                        setDragId(null);
                        if (!id || id === item.id) return;
                        moveToColumn(id, item.columnId, item.id);
                      }}
                      onClick={() => onItemClick?.(item)}
                    >
                      {renderCard ? renderCard(item) : defaultCard(item)}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
