export type KanbanColumn = {
  id: string;
  label: string;
  color?: string;
};

export type KanbanItem = {
  id: string;
  columnId: string;
  title: string;
  subtitle?: string;
  color?: string;
  badge?: string;
  meta?: Record<string, unknown>;
};

export type KanbanFilterOption = { value: string; label: string };

export type KanbanFilterDef = {
  id: string;
  label: string;
  type: 'select' | 'multiselect' | 'search' | 'toggle';
  options?: KanbanFilterOption[];
  placeholder?: string;
  field?: string;
  value?: string | string[] | boolean | null;
};

export type KanbanFilterValues = Record<string, string | string[] | boolean | null | undefined>;

export type KanbanMovePayload = {
  itemId: string;
  fromColumnId: string;
  toColumnId: string;
  beforeItemId?: string | null;
  item: KanbanItem;
  items: KanbanItem[];
};

export function moveKanbanItem(
  items: KanbanItem[],
  itemId: string,
  toColumnId: string,
  order?: number
): KanbanItem[] {
  const moving = items.find((item) => item.id === itemId);
  if (!moving) return items;
  const without = items.filter((item) => item.id !== itemId);
  const updated = { ...moving, columnId: toColumnId };
  const colItems = without.filter((item) => item.columnId === toColumnId);
  const others = without.filter((item) => item.columnId !== toColumnId);
  const idx = order == null || order < 0 || order > colItems.length ? colItems.length : order;
  colItems.splice(idx, 0, updated);
  return [...others, ...colItems];
}
