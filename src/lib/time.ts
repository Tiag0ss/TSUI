export function parseTime(value: string): { hours: number; minutes: number } {
  const [rawHours, rawMinutes] = value.split(':');
  const hours = Number(rawHours);
  const minutes = Number(rawMinutes);
  return {
    hours: Number.isFinite(hours) ? Math.min(23, Math.max(0, hours)) : 0,
    minutes: Number.isFinite(minutes) ? Math.min(59, Math.max(0, minutes)) : 0,
  };
}

export function formatTime(hours: number, minutes: number): string {
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export function compareTime(left: string, right: string): number {
  const a = parseTime(left);
  const b = parseTime(right);
  return a.hours * 60 + a.minutes - (b.hours * 60 + b.minutes);
}

export function clampTime(value: string, min?: string, max?: string): string {
  if (min && compareTime(value, min) < 0) return min;
  if (max && compareTime(value, max) > 0) return max;
  return value;
}
