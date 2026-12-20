import { describe, expect, it } from 'vitest';
import { resolveDynamicDateRange } from '../src/lib/dynamicDate';

describe('dynamic date range', () => {
  const today = new Date(2026, 11, 19);

  it('resolves today and yesterday', () => {
    expect(resolveDynamicDateRange('today', undefined, today)).toEqual({
      kind: 'today',
      start: '2026-12-19',
      end: '2026-12-19',
    });
    expect(resolveDynamicDateRange('yesterday', undefined, today).start).toBe('2026-12-18');
  });

  it('resolves this week from Monday', () => {
    expect(resolveDynamicDateRange('thisWeek', undefined, today)).toEqual({
      kind: 'thisWeek',
      start: '2026-12-14',
      end: '2026-12-20',
    });
  });
});
