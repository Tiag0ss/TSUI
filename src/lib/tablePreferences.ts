import { reconcileColumnOrder, sanitizeHiddenColumnIds } from './grid';

type TableDensity = 'compact' | 'comfy';

export type TableSort = { id: string; dir: 'asc' | 'desc' };

export type TablePreferences = {
  hiddenColumnIds?: string[];
  columnOrder?: string[];
  pins?: Partial<Record<string, 'left' | 'right' | ''>>;
  widths?: Record<string, number>;
  density?: TableDensity;
  sort?: TableSort | null;
};

export const TABLE_PREFERENCES_PREFIX = 'tsui.table.';

export function tablePreferencesStorageKey(persistKey: string): string {
  return `${TABLE_PREFERENCES_PREFIX}${persistKey}`;
}

function storage(): Storage | null {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

export function readTablePreferences(persistKey: string): TablePreferences | null {
  const store = storage();
  if (!store || !persistKey) return null;
  try {
    const raw = store.getItem(tablePreferencesStorageKey(persistKey));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as TablePreferences;
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

export function writeTablePreferences(persistKey: string, preferences: TablePreferences): void {
  const store = storage();
  if (!store || !persistKey) return;
  try {
    store.setItem(tablePreferencesStorageKey(persistKey), JSON.stringify(preferences));
  } catch {
    /* ignore quota / private mode */
  }
}

export function defaultTablePreferences(
  columnIds: string[],
  options: {
    hiddenColumnIds?: string[];
    density?: TableDensity;
    pins?: Partial<Record<string, 'left' | 'right' | ''>>;
  } = {},
): TablePreferences {
  return {
    hiddenColumnIds: options.hiddenColumnIds ?? [],
    columnOrder: [...columnIds],
    pins: options.pins ?? {},
    widths: {},
    density: options.density ?? 'comfy',
    sort: null,
  };
}

export function sanitizeTablePreferences(
  raw: TablePreferences | null | undefined,
  columnIds: string[],
  hideable: (id: string) => boolean = () => true,
  fallback: TablePreferences = defaultTablePreferences(columnIds),
): TablePreferences {
  const available = new Set(columnIds);
  const source = raw ?? fallback;
  const pins = Object.fromEntries(
    Object.entries(source.pins ?? fallback.pins ?? {}).filter(
      (entry): entry is [string, 'left' | 'right' | ''] =>
        available.has(entry[0]) && (entry[1] === 'left' || entry[1] === 'right' || entry[1] === ''),
    ),
  );
  const widths = Object.fromEntries(
    Object.entries(source.widths ?? {}).flatMap(([id, value]) => {
      const numeric = Number(value);
      if (!available.has(id) || !Number.isFinite(numeric)) return [];
      return [[id, Math.max(72, Math.min(1400, Math.round(numeric)))]];
    }),
  );
  const sortId = source.sort?.id;
  const sortDir = source.sort?.dir;
  const sort =
    sortId && available.has(sortId) && (sortDir === 'asc' || sortDir === 'desc') ? { id: sortId, dir: sortDir } : null;

  return {
    hiddenColumnIds: sanitizeHiddenColumnIds(columnIds, source.hiddenColumnIds ?? fallback.hiddenColumnIds ?? [], hideable),
    columnOrder: reconcileColumnOrder(source.columnOrder ?? fallback.columnOrder ?? columnIds, columnIds),
    pins,
    widths,
    density: source.density === 'compact' || source.density === 'comfy' ? source.density : (fallback.density ?? 'comfy'),
    sort,
  };
}
