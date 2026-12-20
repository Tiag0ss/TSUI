import { describe, expect, it } from 'vitest';
import {
  buildGanttDayColumns,
  clipGanttBar,
  flattenGanttTree,
  ganttBarOffset,
  ganttVisibleDays,
  type GanttItem,
} from '../src/gantt/layout';

describe('Gantt layout', () => {
  it('clips bars to the visible window', () => {
    expect(clipGanttBar(-2, 5, 10)).toEqual({
      leftDays: 0,
      widthDays: 3,
      clippedStart: true,
      clippedEnd: false,
    });
    expect(clipGanttBar(12, 3, 10)).toBeNull();
  });

  it('flattens a parent/child tree', () => {
    const items: GanttItem[] = [
      { id: 'p', label: 'Parent', start: '2026-01-01', end: '2026-01-10' },
      { id: 'c', label: 'Child', start: '2026-01-02', end: '2026-01-04', parentId: 'p' },
    ];
    const rows = flattenGanttTree(items, new Set(['p']));
    expect(rows.map((row) => [row.item.id, row.level])).toEqual([
      ['p', 0],
      ['c', 1],
    ]);
  });

  it('builds day columns and week scale length', () => {
    expect(ganttVisibleDays('week')).toBe(30);
    const columns = buildGanttDayColumns('2026-12-19', 3, '2026-12-19');
    expect(columns).toHaveLength(3);
    expect(columns[0].isToday).toBe(true);
    expect(ganttBarOffset('2026-12-19', '2026-12-21', '2026-12-22')).toEqual({
      offsetDays: 2,
      spanDays: 2,
    });
  });
});
