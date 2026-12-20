import { describe, expect, it } from 'vitest';
import { formatDisplayDate, nextDateRange, previewDateRange, rangeDayCount } from '../src/date/calendar';

describe('date range helpers', () => {
  it('formats a display date', () => {
    expect(formatDisplayDate('2026-12-18')).toBe('18 Dec 2026');
  });

  it('counts inclusive days in a range', () => {
    expect(rangeDayCount('2026-12-18', '2026-12-22')).toBe(5);
  });

  it('selects a start date and then an end date', () => {
    expect(nextDateRange('2026-12-18', '', '', 'start')).toEqual({
      start: '2026-12-18',
      end: '2026-12-18',
      picking: 'end',
    });
    expect(nextDateRange('2026-12-22', '2026-12-18', '2026-12-18', 'end')).toEqual({
      start: '2026-12-18',
      end: '2026-12-22',
      picking: 'start',
    });
  });

  it('swaps the range when the end date is before the start', () => {
    expect(nextDateRange('2026-12-16', '2026-12-18', '2026-12-18', 'end')).toEqual({
      start: '2026-12-16',
      end: '2026-12-18',
      picking: 'start',
    });
  });

  it('previews the hovered end date', () => {
    expect(previewDateRange('2026-12-18', '2026-12-18', '2026-12-22', 'end')).toEqual({
      start: '2026-12-18',
      end: '2026-12-22',
    });
  });
});
