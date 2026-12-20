import { describe, expect, it } from 'vitest';
import { isIsoInRange, monthGrid, toIsoDate } from '../src/date/calendar';

describe('calendar helpers', () => {
  it('formats a local ISO date', () => {
    expect(toIsoDate(new Date(2026, 11, 19))).toBe('2026-12-19');
  });

  it('builds a 6-week month grid starting on Monday', () => {
    const days = monthGrid(2026, 11);
    expect(days).toHaveLength(42);
    expect(days[0]?.iso).toBe('2026-11-30');
    expect(days.some((day) => day.iso === '2026-12-19' && day.inMonth)).toBe(true);
  });

  it('checks inclusive ISO ranges', () => {
    expect(isIsoInRange('2026-12-19', '2026-12-18', '2026-12-22')).toBe(true);
    expect(isIsoInRange('2026-12-17', '2026-12-18', '2026-12-22')).toBe(false);
  });
});
