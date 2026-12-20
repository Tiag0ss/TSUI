import type { KanbanFilterDef, KanbanFilterValues, KanbanItem } from './types';

export function initialKanbanFilterValues(filters: KanbanFilterDef[] | undefined): KanbanFilterValues {
  const out: KanbanFilterValues = {};
  for (const filter of filters || []) {
    if (filter.value !== undefined) {
      out[filter.id] = filter.value;
      continue;
    }
    if (filter.type === 'multiselect') out[filter.id] = [];
    else if (filter.type === 'toggle') out[filter.id] = false;
    else if (filter.type === 'search') out[filter.id] = '';
    else out[filter.id] = null;
  }
  return out;
}

function readItemField(item: KanbanItem, field: string): unknown {
  if (field.startsWith('meta.')) return item.meta?.[field.slice(5)];
  if (field === 'title') return item.title;
  if (field === 'subtitle') return item.subtitle;
  if (field === 'badge') return item.badge;
  if (field === 'columnId') return item.columnId;
  if (field === 'color') return item.color;
  if (field === 'id') return item.id;
  return item.meta?.[field];
}

function asStringList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((entry) => String(entry));
  if (value == null || value === '') return [];
  return [String(value)];
}

export function isKanbanFilterInactive(def: KanbanFilterDef, value: unknown): boolean {
  if (def.type === 'search') return !String(value ?? '').trim();
  if (def.type === 'toggle') return value !== true;
  if (def.type === 'multiselect') return asStringList(value).length === 0;
  return value == null || value === '';
}

export function itemMatchesKanbanFilters(
  item: KanbanItem,
  filters: KanbanFilterDef[] | undefined,
  values: KanbanFilterValues
): boolean {
  if (!filters || filters.length === 0) return true;
  for (const def of filters) {
    const value = values[def.id];
    if (isKanbanFilterInactive(def, value)) continue;

    if (def.type === 'search') {
      const query = String(value ?? '')
        .trim()
        .toLowerCase();
      if (!query) continue;
      if (def.field) {
        const raw = readItemField(item, def.field);
        if (!String(raw ?? '').toLowerCase().includes(query)) return false;
      } else {
        const hay = [item.title, item.subtitle, item.badge].filter(Boolean).join(' ').toLowerCase();
        if (!hay.includes(query)) return false;
      }
      continue;
    }

    if (def.type === 'toggle') {
      if (value !== true) continue;
      if (!def.field) continue;
      if (!readItemField(item, def.field)) return false;
      continue;
    }

    if (!def.field) continue;

    const rawList = asStringList(readItemField(item, def.field));
    if (def.type === 'multiselect') {
      const wanted = asStringList(value);
      if (wanted.length === 0) continue;
      if (!wanted.some((entry) => rawList.includes(entry))) return false;
      continue;
    }

    if (!rawList.includes(String(value))) return false;
  }
  return true;
}

export function filterKanbanItems(
  items: KanbanItem[],
  filters: KanbanFilterDef[] | undefined,
  values: KanbanFilterValues
): KanbanItem[] {
  return items.filter((item) => itemMatchesKanbanFilters(item, filters, values));
}
