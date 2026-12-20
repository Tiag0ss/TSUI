import { toIsoDate } from '../date/calendar';

export type DynamicDateKind =
  | 'today'
  | 'yesterday'
  | 'thisWeek'
  | 'thisMonth'
  | 'last7'
  | 'last30'
  | 'custom';

export type DynamicDateRangeValue = {
  kind: DynamicDateKind;
  start: string;
  end: string;
};

function addDays(date: Date, amount: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

function startOfWeek(date: Date): Date {
  const next = new Date(date);
  const day = (next.getDay() + 6) % 7;
  next.setDate(next.getDate() - day);
  next.setHours(0, 0, 0, 0);
  return next;
}

export function resolveDynamicDateRange(
  kind: DynamicDateKind,
  custom?: { start: string; end: string },
  today = new Date()
): DynamicDateRangeValue {
  const isoToday = toIsoDate(today);
  if (kind === 'custom') {
    return { kind, start: custom?.start ?? isoToday, end: custom?.end ?? isoToday };
  }
  if (kind === 'today') return { kind, start: isoToday, end: isoToday };
  if (kind === 'yesterday') {
    const iso = toIsoDate(addDays(today, -1));
    return { kind, start: iso, end: iso };
  }
  if (kind === 'thisWeek') {
    const start = startOfWeek(today);
    return { kind, start: toIsoDate(start), end: toIsoDate(addDays(start, 6)) };
  }
  if (kind === 'thisMonth') {
    const start = new Date(today.getFullYear(), today.getMonth(), 1);
    const end = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    return { kind, start: toIsoDate(start), end: toIsoDate(end) };
  }
  if (kind === 'last7') return { kind, start: toIsoDate(addDays(today, -6)), end: isoToday };
  return { kind: 'last30', start: toIsoDate(addDays(today, -29)), end: isoToday };
}

export const DYNAMIC_DATE_OPTIONS: Array<{ kind: DynamicDateKind; label: string }> = [
  { kind: 'today', label: 'Today' },
  { kind: 'yesterday', label: 'Yesterday' },
  { kind: 'thisWeek', label: 'This week' },
  { kind: 'thisMonth', label: 'This month' },
  { kind: 'last7', label: 'Last 7 days' },
  { kind: 'last30', label: 'Last 30 days' },
  { kind: 'custom', label: 'Custom' },
];
