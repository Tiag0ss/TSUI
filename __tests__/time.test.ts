import { describe, expect, it } from 'vitest';
import { clampTime, compareTime, formatTime, parseTime } from '../src/lib/time';
import { visibleWindow } from '../src/lib/virtual';

describe('time helpers', () => {
  it('parses and formats HH:MM', () => {
    expect(parseTime('09:30')).toEqual({ hours: 9, minutes: 30 });
    expect(formatTime(9, 5)).toBe('09:05');
  });

  it('compares and clamps times', () => {
    expect(compareTime('09:00', '17:30')).toBeLessThan(0);
    expect(clampTime('08:00', '09:00', '17:00')).toBe('09:00');
    expect(clampTime('18:00', '09:00', '17:00')).toBe('17:00');
  });
});

describe('virtual window', () => {
  it('returns a padded slice for the current scroll', () => {
    const windowed = visibleWindow(84, 168, 42, 40, 1);
    expect(windowed.start).toBe(1);
    expect(windowed.end).toBeGreaterThan(windowed.start);
    expect(windowed.top).toBe(42);
  });
});
