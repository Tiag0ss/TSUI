import { describe, expect, it } from 'vitest';
import { aggregateNumbers, ancestorTreeIds, collectTreeRows, flattenTreeRows, formatAggregate, matchingTreeIds } from '../src/lib/grid';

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
