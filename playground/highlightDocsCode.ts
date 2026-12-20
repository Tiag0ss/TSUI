const KEYWORDS = new Set([
  'as',
  'async',
  'await',
  'break',
  'case',
  'catch',
  'class',
  'const',
  'continue',
  'default',
  'delete',
  'do',
  'else',
  'export',
  'extends',
  'false',
  'finally',
  'for',
  'from',
  'function',
  'if',
  'import',
  'in',
  'instanceof',
  'let',
  'new',
  'null',
  'of',
  'return',
  'static',
  'switch',
  'this',
  'throw',
  'true',
  'try',
  'typeof',
  'undefined',
  'var',
  'void',
  'while',
  'yield',
]);

const BUILTINS = new Set(['npm', 'npx', 'pnpm', 'yarn']);

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function span(kind: string, value: string) {
  return `<span class="tok-${kind}">${escapeHtml(value)}</span>`;
}

function skipString(source: string, start: number) {
  const quote = source[start];
  let index = start + 1;
  while (index < source.length) {
    if (source[index] === '\\') {
      index += 2;
      continue;
    }
    if (source[index] === quote) return index + 1;
    index += 1;
  }
  return source.length;
}

function readBalanced(source: string, start: number, open: string, close: string) {
  let depth = 0;
  let index = start;
  while (index < source.length) {
    const char = source[index];
    if (char === '"' || char === "'" || char === '`') {
      index = skipString(source, index);
      continue;
    }
    if (char === '/' && source[index + 1] === '/') {
      while (index < source.length && source[index] !== '\n') index += 1;
      continue;
    }
    if (char === open) depth += 1;
    else if (char === close) {
      depth -= 1;
      if (depth === 0) return index + 1;
    }
    index += 1;
  }
  return source.length;
}

function highlightRange(source: string, start: number, end: number): string {
  let index = start;
  let html = '';
  let jsxDepth = 0;

  while (index < end) {
    const char = source[index] ?? '';
    const next = source[index + 1] ?? '';

    if (jsxDepth > 0 && char !== '<' && char !== '{') {
      let cursor = index;
      while (cursor < end && source[cursor] !== '<' && source[cursor] !== '{') cursor += 1;
      html += escapeHtml(source.slice(index, cursor));
      index = cursor;
      continue;
    }

    if (char === '/' && next === '/') {
      let cursor = index;
      while (cursor < end && source[cursor] !== '\n') cursor += 1;
      html += span('comment', source.slice(index, cursor));
      index = cursor;
      continue;
    }

    if (char === '"' || char === "'" || char === '`') {
      const stop = Math.min(skipString(source, index), end);
      html += span('string', source.slice(index, stop));
      index = stop;
      continue;
    }

    if (char === '{') {
      const stop = Math.min(readBalanced(source, index, '{', '}'), end);
      html += escapeHtml('{');
      html += highlightRange(source, index + 1, Math.max(index + 1, stop - 1));
      if (stop > index + 1) html += escapeHtml('}');
      index = stop;
      continue;
    }

    if (char === '<' && /[A-Za-z/!]/.test(next)) {
      const tag = highlightTag(source, index, end);
      html += tag.html;
      index = tag.index;
      if (tag.kind === 'open') jsxDepth += 1;
      else if (tag.kind === 'close') jsxDepth = Math.max(0, jsxDepth - 1);
      continue;
    }

    if (/[0-9]/.test(char) && (index === start || !/[A-Za-z0-9_]/.test(source[index - 1] ?? ''))) {
      let cursor = index;
      while (cursor < end && /[0-9._]/.test(source[cursor] ?? '')) cursor += 1;
      html += span('number', source.slice(index, cursor));
      index = cursor;
      continue;
    }

    if (/[A-Za-z_$]/.test(char)) {
      let cursor = index + 1;
      while (cursor < end && /[A-Za-z0-9_$]/.test(source[cursor] ?? '')) cursor += 1;
      const word = source.slice(index, cursor);
      if (KEYWORDS.has(word)) html += span('keyword', word);
      else if (BUILTINS.has(word)) html += span('builtin', word);
      else if (source[cursor] === '(') html += span('fn', word);
      else if (/^[A-Z]/.test(word)) html += span('type', word);
      else html += escapeHtml(word);
      index = cursor;
      continue;
    }

    html += escapeHtml(char);
    index += 1;
  }

  return html;
}

function highlightTag(source: string, start: number, end: number) {
  let index = start;
  let html = escapeHtml('<');
  index += 1;
  let kind: 'open' | 'close' | 'self' = 'open';

  if (source[index] === '/') {
    html += escapeHtml('/');
    index += 1;
    kind = 'close';
  }

  const nameStart = index;
  while (index < end && /[A-Za-z0-9_.:-]/.test(source[index] ?? '')) index += 1;
  const tagName = source.slice(nameStart, index);
  html += tagName ? span('tag', tagName) : '';

  while (index < end) {
    const char = source[index] ?? '';
    if (char === '>') {
      html += escapeHtml('>');
      return { html, index: index + 1, kind };
    }
    if (char === '/' && source[index + 1] === '>') {
      html += escapeHtml('/>');
      return { html, index: index + 2, kind: 'self' as const };
    }
    if (/\s/.test(char)) {
      html += char;
      index += 1;
      continue;
    }
    if (char === '{') {
      const stop = Math.min(readBalanced(source, index, '{', '}'), end);
      html += escapeHtml('{');
      html += highlightRange(source, index + 1, Math.max(index + 1, stop - 1));
      if (stop > index + 1) html += escapeHtml('}');
      index = stop;
      continue;
    }

    const attrStart = index;
    while (index < end && /[A-Za-z0-9_$:.-]/.test(source[index] ?? '')) index += 1;
    if (index === attrStart) {
      html += escapeHtml(char);
      index += 1;
      continue;
    }
    html += span('attr', source.slice(attrStart, index));
    if (source[index] === '=') {
      html += escapeHtml('=');
      index += 1;
      const value = source[index] ?? '';
      if (value === '"' || value === "'" || value === '`') {
        const stop = Math.min(skipString(source, index), end);
        html += span('string', source.slice(index, stop));
        index = stop;
      } else if (value === '{') {
        const stop = Math.min(readBalanced(source, index, '{', '}'), end);
        html += escapeHtml('{');
        html += highlightRange(source, index + 1, Math.max(index + 1, stop - 1));
        if (stop > index + 1) html += escapeHtml('}');
        index = stop;
      }
    }
  }

  return { html, index, kind };
}

export function highlightDocsCode(source: string) {
  return highlightRange(source, 0, source.length);
}
