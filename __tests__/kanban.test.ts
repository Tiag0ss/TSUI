import { describe, expect, it } from 'vitest';
import { filterKanbanItems, initialKanbanFilterValues } from '../src/kanban/filters';
import { moveKanbanItem, type KanbanItem } from '../src/kanban/types';

const items: KanbanItem[] = [
  { id: 'a', columnId: 'todo', title: 'Alpha', badge: 'ui' },
  { id: 'b', columnId: 'doing', title: 'Beta', subtitle: 'search me' },
  { id: 'c', columnId: 'todo', title: 'Gamma' },
];

describe('Kanban helpers', () => {
  it('moves an item to another column', () => {
    const next = moveKanbanItem(items, 'a', 'doing');
    expect(next.find((item) => item.id === 'a')?.columnId).toBe('doing');
    expect(next.filter((item) => item.columnId === 'doing').map((item) => item.id)).toEqual(['b', 'a']);
  });

  it('filters items by search', () => {
    const filters = [{ id: 'q', label: 'Search', type: 'search' as const }];
    const values = { ...initialKanbanFilterValues(filters), q: 'search me' };
    expect(filterKanbanItems(items, filters, values).map((item) => item.id)).toEqual(['b']);
  });
});
