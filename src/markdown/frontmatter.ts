export type ParsedFrontmatter = {
  hasFrontmatter: boolean;
  data: Record<string, unknown>;
  body: string;
};

function parseScalar(raw: string): unknown {
  const value = raw.trim();
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (value === 'null' || value === '~' || value === '') return value === '' ? '' : null;
  if (/^-?\d+(\.\d+)?$/.test(value)) return Number(value);
  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
    return value.slice(1, -1);
  }
  if (value.startsWith('[') && value.endsWith(']')) {
    return value
      .slice(1, -1)
      .split(',')
      .map((part) => String(parseScalar(part)))
      .filter((part) => part !== '');
  }
  return value;
}

function parseSimpleYaml(block: string): Record<string, unknown> {
  const data: Record<string, unknown> = {};
  const lines = block.replace(/\r\n/g, '\n').split('\n');
  let currentKey: string | null = null;
  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const listItem = line.match(/^\s*-\s+(.*)$/);
    if (listItem && currentKey) {
      const existing = data[currentKey];
      const list = Array.isArray(existing) ? existing : [];
      list.push(parseScalar(listItem[1]));
      data[currentKey] = list;
      continue;
    }
    const pair = line.match(/^([A-Za-z0-9_.-]+):\s*(.*)$/);
    if (!pair) continue;
    currentKey = pair[1];
    data[currentKey] = pair[2] === '' ? [] : parseScalar(pair[2]);
  }
  return data;
}

export function parseFrontmatter(markdown: string): ParsedFrontmatter {
  const input = String(markdown || '');
  if (!input.startsWith('---')) {
    return { hasFrontmatter: false, data: {}, body: input };
  }
  const match = input.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) {
    return { hasFrontmatter: false, data: {}, body: input };
  }
  return {
    hasFrontmatter: true,
    data: parseSimpleYaml(match[1]),
    body: input.slice(match[0].length).replace(/^\n/, ''),
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderFrontmatterHtml(data: Record<string, unknown>): string {
  const keys = Object.keys(data);
  if (!keys.length) return '';
  const rows = keys
    .map((key) => {
      const raw = data[key];
      const value = Array.isArray(raw) ? raw.map(String).join(', ') : raw == null ? '' : String(raw);
      return `<div class="tsui-fm-row"><div class="tsui-fm-key">${escapeHtml(key)}</div><div>${escapeHtml(value)}</div></div>`;
    })
    .join('');
  return `<aside class="tsui-frontmatter"><div class="tsui-fm-title">Properties</div>${rows}</aside>`;
}
