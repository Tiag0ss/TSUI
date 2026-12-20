export function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

export function toIsoDate(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function parseIsoDate(iso: string): Date {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(year, (month || 1) - 1, day || 1);
}

export function addMonths(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}

export function startOfWeek(date: Date): Date {
  const next = new Date(date);
  const day = (next.getDay() + 6) % 7;
  next.setDate(next.getDate() - day);
  next.setHours(0, 0, 0, 0);
  return next;
}

export function monthGrid(year: number, month: number): Array<{ iso: string; inMonth: boolean; date: Date }> {
  const first = new Date(year, month, 1);
  const start = startOfWeek(first);
  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return { iso: toIsoDate(date), inMonth: date.getMonth() === month, date };
  });
}

export function formatMonthLabel(date: Date): string {
  return date.toLocaleString('en', { month: 'long', year: 'numeric' });
}

export function isIsoInRange(iso: string, start?: string, end?: string): boolean {
  if (start && iso < start) return false;
  if (end && iso > end) return false;
  return true;
}

export function formatDisplayDate(iso: string): string {
  if (!iso) return '';
  return parseIsoDate(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatDisplayDateTime(iso: string, time: string): string {
  const date = formatDisplayDate(iso);
  if (!date) return '';
  return time ? `${date}, ${time}` : date;
}

export function rangeDayCount(start: string, end: string): number {
  if (!start || !end) return 0;
  const ms = parseIsoDate(end).getTime() - parseIsoDate(start).getTime();
  return Math.round(ms / 86_400_000) + 1;
}

export function nextDateRange(
  iso: string,
  start: string,
  end: string,
  picking: 'start' | 'end'
): { start: string; end: string; picking: 'start' | 'end' } {
  if (picking === 'start' || !start) return { start: iso, end: iso, picking: 'end' };
  if (iso < start) return { start: iso, end: start, picking: 'start' };
  return { start, end: iso, picking: 'start' };
}

export function previewDateRange(
  start: string,
  end: string,
  hover: string | null,
  picking: 'start' | 'end'
): { start: string; end: string } {
  if (picking !== 'end' || !hover || !start) return { start, end };
  return hover < start ? { start: hover, end: start } : { start, end: hover };
}
