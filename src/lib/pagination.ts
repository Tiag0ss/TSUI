export function paginate<T>(items: T[], page: number, pageSize: number): T[] {
  const safePage = Math.max(1, page);
  const start = (safePage - 1) * pageSize;
  return items.slice(start, start + pageSize);
}

export function pageCount(total: number, pageSize: number): number {
  return Math.max(1, Math.ceil(total / Math.max(1, pageSize)));
}

export function paginationRange(page: number, count: number, siblingCount = 1): Array<number | 'ellipsis'> {
  const totalNumbers = siblingCount * 2 + 5;
  if (count <= totalNumbers) return Array.from({ length: count }, (_, index) => index + 1);

  const left = Math.max(page - siblingCount, 1);
  const right = Math.min(page + siblingCount, count);
  const showLeft = left > 2;
  const showRight = right < count - 1;
  const items: Array<number | 'ellipsis'> = [1];
  if (showLeft) items.push('ellipsis');
  for (let value = showLeft ? left : 2; value <= (showRight ? right : count - 1); value += 1) items.push(value);
  if (showRight) items.push('ellipsis');
  if (count > 1) items.push(count);
  return items;
}
