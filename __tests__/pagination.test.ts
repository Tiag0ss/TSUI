import { describe, expect, it } from 'vitest';
import { pageCount, paginate, paginationRange } from '../src/lib/pagination';

describe('pagination helpers', () => {
  it('slices a page of items', () => {
    expect(paginate(['a', 'b', 'c', 'd'], 2, 2)).toEqual(['c', 'd']);
  });

  it('counts pages', () => {
    expect(pageCount(9, 4)).toBe(3);
  });

  it('builds a compact range with ellipsis', () => {
    expect(paginationRange(6, 12)).toEqual([1, 'ellipsis', 5, 6, 7, 'ellipsis', 12]);
  });
});
