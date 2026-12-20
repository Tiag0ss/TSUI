export type WrapSpec =
  | { kind: 'wrap' | 'block'; before: string; after: string; placeholder: string }
  | { kind: 'prefix'; prefix: string };

export type ListContinue =
  | { kind: 'continue'; insert: string }
  | { kind: 'exit'; removePrefixLen: number }
  | null;

export function applySpec(
  value: string,
  start: number,
  end: number,
  spec: WrapSpec
): { next: string; selectStart: number; selectEnd: number } {
  const selected = value.slice(start, end);

  if (spec.kind === 'wrap' || spec.kind === 'block') {
    const inner = selected || spec.placeholder || '';
    const next = value.slice(0, start) + spec.before + inner + spec.after + value.slice(end);
    const selectStart = start + spec.before.length;
    return { next, selectStart, selectEnd: selectStart + inner.length };
  }

  if (spec.kind !== 'prefix') {
    return { next: value, selectStart: start, selectEnd: end };
  }

  const lineStart = value.lastIndexOf('\n', Math.max(0, start - 1)) + 1;
  const lineEndIdx = value.indexOf('\n', end);
  const lineEnd = lineEndIdx === -1 ? value.length : lineEndIdx;
  const block = value.slice(lineStart, lineEnd);
  const lines = block.split('\n').map((line) => (line.startsWith(spec.prefix) ? line : spec.prefix + line));
  const replaced = lines.join('\n');
  const next = value.slice(0, lineStart) + replaced + value.slice(lineEnd);
  return { next, selectStart: lineStart, selectEnd: lineStart + replaced.length };
}

export function listContinueForLine(line: string): ListContinue {
  const task = line.match(/^(\s*)([-*+])\s+\[([ xX\-])\]\s+(.*)$/);
  if (task) {
    if (!task[4].trim()) return { kind: 'exit', removePrefixLen: line.length };
    return { kind: 'continue', insert: `\n${task[1]}${task[2]} [ ] ` };
  }

  const numbered = line.match(/^(\s*)(\d+)\.\s+(.*)$/);
  if (numbered) {
    if (!numbered[3].trim()) return { kind: 'exit', removePrefixLen: line.length };
    return { kind: 'continue', insert: `\n${numbered[1]}${Number(numbered[2]) + 1}. ` };
  }

  const bullet = line.match(/^(\s*)([-*+])\s+(.*)$/);
  if (bullet) {
    if (!bullet[3].trim()) return { kind: 'exit', removePrefixLen: line.length };
    return { kind: 'continue', insert: `\n${bullet[1]}${bullet[2]} ` };
  }

  return null;
}

export const MARKDOWN_TOOLBAR: Array<{ label: string; title: string; spec: WrapSpec }> = [
  { label: 'B', title: 'Bold (Ctrl+B)', spec: { kind: 'wrap', before: '**', after: '**', placeholder: 'bold' } },
  { label: 'I', title: 'Italic (Ctrl+I)', spec: { kind: 'wrap', before: '*', after: '*', placeholder: 'italic' } },
  { label: 'S', title: 'Strikethrough', spec: { kind: 'wrap', before: '~~', after: '~~', placeholder: 'text' } },
  { label: 'H1', title: 'Heading 1', spec: { kind: 'prefix', prefix: '# ' } },
  { label: 'H2', title: 'Heading 2', spec: { kind: 'prefix', prefix: '## ' } },
  { label: 'H3', title: 'Heading 3', spec: { kind: 'prefix', prefix: '### ' } },
  { label: '•', title: 'Bullet list', spec: { kind: 'prefix', prefix: '- ' } },
  { label: '1.', title: 'Numbered list', spec: { kind: 'prefix', prefix: '1. ' } },
  { label: '☐', title: 'Task list', spec: { kind: 'prefix', prefix: '- [ ] ' } },
  { label: '❝', title: 'Quote', spec: { kind: 'prefix', prefix: '> ' } },
  { label: '</>', title: 'Inline code', spec: { kind: 'wrap', before: '`', after: '`', placeholder: 'code' } },
  { label: '{ }', title: 'Code block', spec: { kind: 'wrap', before: '\n```\n', after: '\n```\n', placeholder: 'code' } },
  { label: 'Link', title: 'Link (Ctrl+K)', spec: { kind: 'wrap', before: '[', after: '](https://)', placeholder: 'text' } },
  { label: '—', title: 'Divider', spec: { kind: 'block', before: '\n---\n', after: '', placeholder: '' } },
];
