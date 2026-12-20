export function moveSelected<T extends { id: string }>(
  items: T[],
  selectedIds: string[],
  direction: 'up' | 'down' | 'top' | 'bottom',
): T[] {
  if (!selectedIds.length) return items;
  const selected = new Set(selectedIds);
  const moving = items.filter((item) => selected.has(item.id));
  const rest = items.filter((item) => !selected.has(item.id));
  if (direction === 'top') return [...moving, ...rest];
  if (direction === 'bottom') return [...rest, ...moving];

  const next = [...items];
  if (direction === 'up') {
    for (let index = 1; index < next.length; index += 1) {
      if (selected.has(next[index]!.id) && !selected.has(next[index - 1]!.id)) {
        [next[index - 1], next[index]] = [next[index]!, next[index - 1]!];
      }
    }
    return next;
  }
  for (let index = next.length - 2; index >= 0; index -= 1) {
    if (selected.has(next[index]!.id) && !selected.has(next[index + 1]!.id)) {
      [next[index], next[index + 1]] = [next[index + 1]!, next[index]!];
    }
  }
  return next;
}

export function reorderByIndex<T>(items: T[], from: number, to: number): T[] {
  if (from === to || from < 0 || to < 0 || from >= items.length || to >= items.length) return items;
  const next = [...items];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved!);
  return next;
}
