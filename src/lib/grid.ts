export type GridAggregate = 'sum' | 'avg' | 'min' | 'max' | 'count';

export function flattenTreeRows<T extends { id: string }>(
  rows: T[],
  getChildren: ((row: T) => T[] | undefined) | undefined,
  expanded: Set<string>,
  depth = 0,
): Array<{ row: T; depth: number; hasChildren: boolean }> {
  if (!getChildren) return rows.map((row) => ({ row, depth: 0, hasChildren: false }));
  const next: Array<{ row: T; depth: number; hasChildren: boolean }> = [];
  for (const row of rows) {
    const children = getChildren(row) ?? [];
    next.push({ row, depth, hasChildren: children.length > 0 });
    if (children.length > 0 && expanded.has(row.id)) {
      next.push(...flattenTreeRows(children, getChildren, expanded, depth + 1));
    }
  }
  return next;
}

export function collectTreeRows<T extends { id: string }>(rows: T[], getChildren?: (row: T) => T[] | undefined): T[] {
  if (!getChildren) return rows;
  const next: T[] = [];
  for (const row of rows) {
    next.push(row);
    next.push(...collectTreeRows(getChildren(row) ?? [], getChildren));
  }
  return next;
}

export function matchingTreeIds<T extends { id: string }>(
  rows: T[],
  getChildren: ((row: T) => T[] | undefined) | undefined,
  matches: (row: T) => boolean,
): Set<string> {
  const ids = new Set<string>();
  const walk = (row: T): boolean => {
    const childMatch = (getChildren?.(row) ?? []).some(walk);
    const self = matches(row);
    if (self || childMatch) ids.add(row.id);
    return self || childMatch;
  };
  rows.forEach(walk);
  return ids;
}

export function ancestorTreeIds<T extends { id: string }>(
  rows: T[],
  getChildren: ((row: T) => T[] | undefined) | undefined,
  matches: (row: T) => boolean,
): Set<string> {
  const ids = new Set<string>();
  const walk = (row: T, parents: string[]): boolean => {
    const childMatch = (getChildren?.(row) ?? []).some((child) => walk(child, [...parents, row.id]));
    const self = matches(row);
    if (childMatch) ids.add(row.id);
    if ((self || childMatch) && parents.length) parents.forEach((id) => ids.add(id));
    return self || childMatch;
  };
  rows.forEach((row) => walk(row, []));
  return ids;
}

export function aggregateNumbers(values: number[], kind: GridAggregate): number | null {
  if (kind === 'count') return values.length;
  if (values.length === 0) return null;
  if (kind === 'sum') return values.reduce((sum, value) => sum + value, 0);
  if (kind === 'avg') return values.reduce((sum, value) => sum + value, 0) / values.length;
  if (kind === 'min') return Math.min(...values);
  return Math.max(...values);
}

export function formatAggregate(value: number | null, kind: GridAggregate): string {
  if (value == null) return '—';
  if (kind === 'avg') return value.toFixed(1);
  return String(Math.round(value * 100) / 100);
}

export function reconcileColumnOrder(order: string[], columnIds: string[]): string[] {
  const available = new Set(columnIds);
  const kept = order.filter((id) => available.has(id));
  const missing = columnIds.filter((id) => !kept.includes(id));
  return [...kept, ...missing];
}

export function sanitizeHiddenColumnIds(
  columnIds: string[],
  hiddenIds: string[],
  hideable: (id: string) => boolean = () => true,
): string[] {
  const available = new Set(columnIds);
  const hidden = [...new Set(hiddenIds)].filter((id) => available.has(id) && hideable(id));
  const visible = columnIds.filter((id) => !hidden.includes(id));
  if (visible.length > 0) return hidden;
  const keep = columnIds.find((id) => hideable(id)) ?? columnIds[0];
  return hidden.filter((id) => id !== keep);
}

export function toggleHiddenColumnIds(
  columnIds: string[],
  hiddenIds: string[],
  columnId: string,
  hide: boolean,
  hideable: (id: string) => boolean = () => true,
): string[] {
  if (!columnIds.includes(columnId) || !hideable(columnId)) return sanitizeHiddenColumnIds(columnIds, hiddenIds, hideable);
  const next = hide ? [...hiddenIds, columnId] : hiddenIds.filter((id) => id !== columnId);
  return sanitizeHiddenColumnIds(columnIds, next, hideable);
}

export function parseColumnWidth(width: string | undefined, fallback = 128): number {
  if (!width) return fallback;
  const rem = width.match(/^([\d.]+)rem$/);
  if (rem) return Number(rem[1]) * 16;
  const px = width.match(/^([\d.]+)px$/);
  if (px) return Number(px[1]);
  const numeric = Number(width);
  return Number.isFinite(numeric) ? numeric : fallback;
}
