function escapeCell(value: string) {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

export function toCsv(headers: string[], rows: string[][]): string {
  return [headers, ...rows].map((line) => line.map(escapeCell).join(',')).join('\n');
}

export function downloadText(filename: string, contents: string, type = 'text/csv;charset=utf-8') {
  if (typeof document === 'undefined') return;
  const blob = new Blob([contents], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
