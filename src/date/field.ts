import { isIsoInRange, pad2, toIsoDate } from './calendar';

export type DateFieldParts = {
  day: number | null;
  month: number | null;
  year: number | null;
};

export type TimeFieldParts = {
  hours: number | null;
  minutes: number | null;
};

export function emptyDateParts(): DateFieldParts {
  return { day: null, month: null, year: null };
}

export function emptyTimeParts(): TimeFieldParts {
  return { hours: null, minutes: null };
}

export function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

export function isoToDateParts(iso: string): DateFieldParts {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return emptyDateParts();
  const [year, month, day] = iso.split('-').map(Number);
  if (!year || !month || !day) return emptyDateParts();
  return { day, month, year };
}

export function datePartsToIso(parts: DateFieldParts): string {
  if (parts.day == null || parts.month == null || parts.year == null) return '';
  if (parts.month < 1 || parts.month > 12 || parts.year < 1 || parts.year > 9999) return '';
  const maxDay = daysInMonth(parts.year, parts.month);
  if (parts.day < 1 || parts.day > maxDay) return '';
  return toIsoDate(new Date(parts.year, parts.month - 1, parts.day));
}

export function clampDateParts(parts: DateFieldParts): DateFieldParts {
  if (parts.day == null || parts.month == null || parts.year == null) return parts;
  const month = Math.min(12, Math.max(1, parts.month));
  const year = Math.min(9999, Math.max(1, parts.year));
  const maxDay = daysInMonth(year, month);
  return { day: Math.min(maxDay, Math.max(1, parts.day)), month, year };
}

export function commitDateParts(parts: DateFieldParts, min?: string, max?: string): string {
  let iso = datePartsToIso(parts);
  if (!iso && parts.day && parts.month && parts.year && parts.month >= 1 && parts.month <= 12 && parts.year >= 1) {
    iso = datePartsToIso(clampDateParts(parts));
  }
  if (!iso) return '';
  if (!isIsoInRange(iso, min, max)) return '';
  return iso;
}

export function formatDateSection(value: number | null, width: number, placeholder: string): string {
  if (value == null) return placeholder;
  return String(value).padStart(width, '0');
}

export function incrementDateParts(parts: DateFieldParts, section: keyof DateFieldParts, delta: number): DateFieldParts {
  if (section === 'day') {
    const max = parts.year && parts.month ? daysInMonth(parts.year, parts.month) : 31;
    const current = parts.day ?? (delta > 0 ? 0 : max + 1);
    let next = current + delta;
    if (next < 1) next = max;
    if (next > max) next = 1;
    return { ...parts, day: next };
  }
  if (section === 'month') {
    const current = parts.month ?? (delta > 0 ? 0 : 13);
    let next = current + delta;
    if (next < 1) next = 12;
    if (next > 12) next = 1;
    const monthParts = { ...parts, month: next };
    if (monthParts.day && monthParts.year) {
      monthParts.day = Math.min(monthParts.day, daysInMonth(monthParts.year, next));
    }
    return monthParts;
  }
  const current = parts.year ?? new Date().getFullYear();
  const next = Math.min(9999, Math.max(1, current + delta));
  const yearParts = { ...parts, year: next };
  if (yearParts.day && yearParts.month) {
    yearParts.day = Math.min(yearParts.day, daysInMonth(next, yearParts.month));
  }
  return yearParts;
}

export function applyDateDigit(
  parts: DateFieldParts,
  section: keyof DateFieldParts,
  digit: number,
  buffer: string,
): { parts: DateFieldParts; buffer: string; advance: boolean } {
  const width = section === 'year' ? 4 : 2;
  const nextBuffer = `${buffer}${digit}`.slice(-width);
  const numeric = Number(nextBuffer);

  if (section === 'day') {
    const complete = nextBuffer.length >= 2 || digit > 3;
    const day = complete ? Math.min(31, Math.max(1, numeric || 1)) : numeric;
    return { parts: { ...parts, day }, buffer: complete ? '' : nextBuffer, advance: complete };
  }
  if (section === 'month') {
    const complete = nextBuffer.length >= 2 || digit > 1;
    const month = complete ? Math.min(12, Math.max(1, numeric || 1)) : numeric;
    return { parts: { ...parts, month }, buffer: complete ? '' : nextBuffer, advance: complete };
  }

  const complete = nextBuffer.length >= 4;
  return { parts: { ...parts, year: nextBuffer ? numeric : null }, buffer: complete ? '' : nextBuffer, advance: complete };
}

export function timeToParts(value: string): TimeFieldParts {
  if (!/^\d{2}:\d{2}$/.test(value)) return emptyTimeParts();
  const [hours, minutes] = value.split(':').map(Number);
  if (hours == null || minutes == null || hours > 23 || minutes > 59) return emptyTimeParts();
  return { hours, minutes };
}

export function timePartsToValue(parts: TimeFieldParts): string {
  if (parts.hours == null || parts.minutes == null) return '';
  if (parts.hours < 0 || parts.hours > 23 || parts.minutes < 0 || parts.minutes > 59) return '';
  return `${pad2(parts.hours)}:${pad2(parts.minutes)}`;
}

export function incrementTimeParts(parts: TimeFieldParts, section: keyof TimeFieldParts, delta: number): TimeFieldParts {
  if (section === 'hours') {
    const current = parts.hours ?? (delta > 0 ? -1 : 0);
    let next = current + delta;
    if (next < 0) next = 23;
    if (next > 23) next = 0;
    return { ...parts, hours: next };
  }
  const current = parts.minutes ?? (delta > 0 ? -1 : 0);
  let next = current + delta;
  if (next < 0) next = 59;
  if (next > 59) next = 0;
  return { ...parts, minutes: next };
}

export function applyTimeDigit(
  parts: TimeFieldParts,
  section: keyof TimeFieldParts,
  digit: number,
  buffer: string,
): { parts: TimeFieldParts; buffer: string; advance: boolean } {
  const nextBuffer = `${buffer}${digit}`.slice(-2);
  const numeric = Number(nextBuffer);
  if (section === 'hours') {
    const hours = Math.min(23, numeric);
    const complete = nextBuffer.length >= 2 || digit > 2;
    return { parts: { ...parts, hours: complete ? hours : numeric }, buffer: complete ? '' : nextBuffer, advance: complete };
  }
  const minutes = Math.min(59, numeric);
  const complete = nextBuffer.length >= 2 || digit > 5;
  return { parts: { ...parts, minutes: complete ? minutes : numeric }, buffer: complete ? '' : nextBuffer, advance: complete };
}
