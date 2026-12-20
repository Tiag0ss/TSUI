export function visibleWindow(
  scrollTop: number,
  viewportHeight: number,
  rowHeight: number,
  count: number,
  overscan = 4,
) {
  const safeRow = Math.max(1, rowHeight);
  const start = Math.max(0, Math.floor(scrollTop / safeRow) - overscan);
  const visible = Math.ceil(viewportHeight / safeRow) + overscan * 2;
  const end = Math.min(count, start + visible);
  return {
    start,
    end,
    top: start * safeRow,
    bottom: Math.max(0, (count - end) * safeRow),
  };
}
