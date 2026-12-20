import catalogJson from '../data/catalog.json' with { type: 'json' };
import type { CatalogFile, DocEntry } from './types';

const UNSORTED_GROUPS = new Set(['Getting started', 'Theme', 'Icons', 'Content']);

export const catalog = catalogJson as CatalogFile;

export function normalize(value: string): string {
  return value.trim().toLowerCase().replace(/[\s_-]+/g, '');
}

function haystack(entry: DocEntry): string {
  return [
    entry.id,
    entry.title,
    entry.group,
    entry.summary,
    entry.importPath ?? '',
    ...(entry.importNames ?? []),
    ...(entry.keywords ?? []),
  ]
    .join(' ')
    .toLowerCase();
}

export function listGroups() {
  return catalog.groups.map((group) => ({
    group,
    pages: catalog.entries.filter((entry) => entry.group === group && !entry.index && !entry.hidden).length,
  }));
}

export function listComponents(group?: string) {
  const selected = group
    ? catalog.entries.filter((entry) => normalize(entry.group) === normalize(group) && !entry.hidden)
    : catalog.entries.filter((entry) => !entry.hidden);

  if (group && selected.length === 0) {
    throw new Error(`Unknown group "${group}". Use one of: ${catalog.groups.join(', ')}.`);
  }

  const groups = group ? [selected[0]?.group ?? group] : catalog.groups;
  return groups.map((name) => {
    const pages = selected.filter((entry) => entry.group === name);
    const ordered = UNSORTED_GROUPS.has(name)
      ? pages
      : [...pages].sort((a, b) => Number(Boolean(b.index)) - Number(Boolean(a.index)) || a.title.localeCompare(b.title, 'en'));
    return {
      group: name,
      components: ordered.map((entry) => ({
        id: entry.id,
        title: entry.title,
        summary: entry.summary,
        importNames: entry.importNames ?? [],
        index: Boolean(entry.index),
      })),
    };
  });
}

export function searchDocs(query: string, limit = 12) {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];

  return catalog.entries
    .filter((entry) => !entry.hidden)
    .map((entry) => {
      const text = haystack(entry);
      const names = entry.importNames ?? [];
      const idOrTitle = normalize(entry.id) === normalize(query) || normalize(entry.title) === normalize(query);
      const primary = normalize(names[0] ?? '') === normalize(query);
      const imported = names.some((name) => normalize(name) === normalize(query));
      const score = idOrTitle ? 300 : primary ? 200 : imported ? 100 : text.includes(needle) ? 10 : 0;
      return { entry, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title, 'en'))
    .slice(0, limit)
    .map(({ entry }) => ({
      id: entry.id,
      title: entry.title,
      group: entry.group,
      summary: entry.summary,
      importPath: entry.importPath,
      importNames: entry.importNames ?? [],
    }));
}

export function findEntries(idOrName: string): DocEntry[] {
  const needle = normalize(idOrName);
  const byIdOrTitle = catalog.entries.filter(
    (entry) => normalize(entry.id) === needle || normalize(entry.title) === needle
  );
  if (byIdOrTitle.length > 0) return byIdOrTitle;

  const visible = catalog.entries.filter((entry) => !entry.hidden);
  const byImport = visible.filter((entry) =>
    (entry.importNames ?? []).some((name) => normalize(name) === needle)
  );
  if (byImport.length === 1) return byImport;
  if (byImport.length > 1) {
    const primary = byImport.filter((entry) => normalize(entry.importNames?.[0] ?? '') === needle);
    return primary.length > 0 ? primary : byImport;
  }

  return visible.filter((entry) => haystack(entry).includes(idOrName.trim().toLowerCase()));
}

export function formatEntry(entry: DocEntry): string {
  const lines = [
    `# ${entry.title}`,
    '',
    `Group: ${entry.group}`,
    `Id: ${entry.id}`,
    '',
    entry.summary,
  ];

  if (entry.importNames?.length) {
    lines.push('', '## Import', '', '```ts', `import { ${entry.importNames.join(', ')} } from '${entry.importPath ?? '@tiag0ss/tsui'}';`, '```');
  }

  if (entry.usage) {
    lines.push('', '## Usage', '', '```tsx', entry.usage, '```');
  }

  if (entry.props?.length) {
    lines.push('', '## Props', '', '| Name | Type | Default | Description |', '| --- | --- | --- | --- |');
    for (const prop of entry.props) {
      lines.push(`| ${prop.name} | \`${prop.type}\` | ${prop.defaultValue ?? '—'} | ${prop.description} |`);
    }
  }

  if (entry.notes?.length) {
    lines.push('', '## Notes', '');
    for (const note of entry.notes) lines.push(`- ${note}`);
  }

  return lines.join('\n');
}

export function getComponentDocs(idOrName: string): string {
  const matches = findEntries(idOrName);
  if (matches.length === 0) {
    const suggestions = searchDocs(idOrName, 8);
    const hint = suggestions.length
      ? ` Closest matches: ${suggestions.map((item) => item.id).join(', ')}.`
      : '';
    throw new Error(`No TSUI docs found for "${idOrName}".${hint}`);
  }
  if (matches.length > 1) {
    return [
      `Several docs pages match "${idOrName}". Call get_component_docs with one id:`,
      '',
      ...matches.map((entry) => `- ${entry.id}: ${entry.title} — ${entry.summary}`),
    ].join('\n');
  }
  return formatEntry(matches[0]);
}
