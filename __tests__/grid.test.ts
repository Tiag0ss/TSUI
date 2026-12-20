import { describe, expect, it } from 'vitest';
import {
  aggregateNumbers,
  ancestorTreeIds,
  collectTreeRows,
  flattenTreeRows,
  formatAggregate,
  matchingTreeIds,
  reconcileColumnOrder,
  sanitizeHiddenColumnIds,
  toggleHiddenColumnIds,
} from '../src/lib/grid';
import { sanitizeTablePreferences } from '../src/lib/tablePreferences';

type Node = { id: string; name: string; score: number; children?: Node[] };

const TREE: Node[] = [
  {
    id: 'eng',
    name: 'Engineering',
    score: 10,
    children: [
      { id: 'ada', name: 'Ada', score: 96 },
      { id: 'alan', name: 'Alan', score: 88 },
    ],
  },
  { id: 'design', name: 'Design', score: 4, children: [{ id: 'grace', name: 'Grace', score: 91 }] },
];

describe('grid helpers', () => {
  it('flattens only expanded branches', () => {
    expect(flattenTreeRows(TREE, (row) => row.children, new Set(['eng'])).map((item) => item.row.id)).toEqual([
      'eng',
      'ada',
      'alan',
      'design',
    ]);
  });

  it('keeps parents when a descendant matches search', () => {
    const matches = (row: Node) => row.name.toLowerCase().includes('ada');
    expect([...matchingTreeIds(TREE, (row) => row.children, matches)].sort()).toEqual(['ada', 'eng']);
    expect([...ancestorTreeIds(TREE, (row) => row.children, matches)]).toEqual(['eng']);
  });

  it('aggregates numeric values', () => {
    const scores = collectTreeRows(TREE, (row) => row.children).map((row) => row.score);
    expect(aggregateNumbers(scores, 'sum')).toBe(289);
    expect(aggregateNumbers(scores, 'count')).toBe(5);
    expect(formatAggregate(aggregateNumbers([96, 88], 'avg'), 'avg')).toBe('92.0');
  });
});

describe('table column visibility', () => {
  const ids = ['name', 'role', 'score'];

  it('keeps at least one visible column', () => {
    expect(sanitizeHiddenColumnIds(ids, ids)).toEqual(['role', 'score']);
    expect(toggleHiddenColumnIds(ids, ['role', 'score'], 'name', true)).toEqual(['role', 'score']);
  });

  it('hides and shows a column by id', () => {
    expect(toggleHiddenColumnIds(ids, [], 'role', true)).toEqual(['role']);
    expect(toggleHiddenColumnIds(ids, ['role'], 'role', false)).toEqual([]);
  });

  it('ignores unknown ids and locked columns', () => {
    const hideable = (id: string) => id !== 'name';
    expect(sanitizeHiddenColumnIds(ids, ['missing', 'name', 'role'], hideable)).toEqual(['role']);
    expect(toggleHiddenColumnIds(ids, [], 'name', true, hideable)).toEqual([]);
  });

  it('appends new columns without dropping a custom order', () => {
    expect(reconcileColumnOrder(['score', 'name'], ids)).toEqual(['score', 'name', 'role']);
  });
});

describe('table preferences', () => {
  const ids = ['name', 'role', 'score'];

  it('sanitizes stored preferences against current column ids', () => {
    expect(
      sanitizeTablePreferences(
        {
          hiddenColumnIds: ['role', 'missing'],
          columnOrder: ['score', 'ghost', 'name'],
          pins: { name: 'left', gone: 'right', role: '' },
          widths: { score: 40, name: 180.4, extra: 90 },
          density: 'compact',
          sort: { id: 'score', dir: 'desc' },
        },
        ids,
      ),
    ).toEqual({
      hiddenColumnIds: ['role'],
      columnOrder: ['score', 'name', 'role'],
      pins: { name: 'left', role: '' },
      widths: { score: 72, name: 180 },
      density: 'compact',
      sort: { id: 'score', dir: 'desc' },
    });
  });

  it('drops a sort that points at a missing column', () => {
    expect(sanitizeTablePreferences({ sort: { id: 'gone', dir: 'asc' } }, ids).sort).toBeNull();
  });
});
