export function parseIsoDateOnly(value: string): number {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value || ''));
  if (!match) return NaN;
  return Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

export function daysBetween(startIso: string, endIso: string): number {
  const start = parseIsoDateOnly(startIso);
  const end = parseIsoDateOnly(endIso);
  if (Number.isNaN(start) || Number.isNaN(end)) return 0;
  return Math.max(0, Math.round((end - start) / 86400000));
}

export function addDaysIso(startIso: string, days: number): string {
  const time = parseIsoDateOnly(startIso);
  if (Number.isNaN(time)) return startIso;
  const date = new Date(time + days * 86400000);
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function todayIsoLocal(now = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function resizeGanttItem<T extends { id: string; start: string; end: string }>(
  items: T[],
  itemId: string,
  start: string,
  end: string
): T[] {
  return items.map((item) => (item.id === itemId ? { ...item, start, end } : item));
}
