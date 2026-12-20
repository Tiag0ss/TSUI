export const GUIDELINE_TOPICS = [
  'installation',
  'theme',
  'styles',
  'labels',
  'exports',
  'markdown',
  'boards',
  'mcp',
] as const;

export type GuidelineTopic = (typeof GUIDELINE_TOPICS)[number];

const GUIDELINES: Record<GuidelineTopic, string> = {
  installation: `# Installation

Install \`@tiag0ss/tsui\`. \`react\` and \`react-dom\` \`^19\` are peer dependencies.

\`\`\`tsx
import { Button, ThemeProvider } from '@tiag0ss/tsui';
import '@tiag0ss/tsui/styles.css';

export function App() {
  return (
    <ThemeProvider>
      <Button>Save</Button>
    </ThemeProvider>
  );
}
\`\`\`

Import the compiled stylesheet once. Consumers do not need Tailwind. Class names use \`tsui-*\`. Tokens use \`--tsui-*\`. Built entries include \`"use client"\`.
`,
  theme: `# Theme

Wrap the tree in \`ThemeProvider\`.

- Mode: \`system\` | \`light\` | \`dark\` (\`themeMode\`)
- Palette: \`synapse\` | \`catppuccin\` | \`ocean\` | \`forest\` | \`ledger\` | \`ember\` (\`themePalette\`)
- Color vision: \`default\` | \`deuteranopia\` | \`protanopia\` | \`tritanopia\` (\`colorVisionMode\`)

Preferences persist in \`localStorage\`. Read or update them with \`useTheme()\`.

Pickers: \`ThemeModePicker\`, \`ThemePalettePicker\`, \`ColorVisionPicker\`.

Inject \`THEME_EARLY_APPLY_SCRIPT\` in \`<head>\` before paint to avoid a flash of the wrong theme.
`,
  styles: `# Styles

Import \`@tiag0ss/tsui/styles.css\` once. It includes tokens, palettes, components, Markdown preview styles, highlight.js, and KaTeX fonts.

Override tokens on \`:root\` when needed:

\`\`\`css
:root {
  --tsui-accent: #0d9488;
  --tsui-radius: 0.75rem;
  --tsui-control-h: 2.25rem;
}
\`\`\`
`,
  labels: `# Labels

Default UI strings are English. Pass translated \`labels\` from the host app when needed.

\`\`\`tsx
<KanbanBoard labels={{ search: 'Pesquisar', allColumns: 'Todas as colunas' }} />
<GanttChart labels={{ today: 'Hoje', month: 'Mês' }} />
<MarkdownEditor labels={{ edit: 'Editar', preview: 'Pré-visualizar' }} />
\`\`\`
`,
  exports: `# Exports

| Import | Contents |
| --- | --- |
| \`@tiag0ss/tsui\` | Components, theme, pickers, table, charts, Markdown, boards, providers |
| \`@tiag0ss/tsui/styles.css\` | Compiled stylesheet |
| \`@tiag0ss/tsui/markdown\` | \`MarkdownEditor\`, \`MarkdownPreview\`, \`renderMarkdown\` |
| \`@tiag0ss/tsui/kanban\` | \`KanbanBoard\` and helpers |
| \`@tiag0ss/tsui/gantt\` | \`GanttChart\` and layout helpers |
| \`@tiag0ss/tsui/timeline\` | \`Timeline\` |

The root export already re-exports Markdown, Kanban, Gantt, and Timeline.
`,
  markdown: `# Markdown

\`\`\`tsx
import { MarkdownEditor, MarkdownPreview, renderMarkdown } from '@tiag0ss/tsui/markdown';
\`\`\`

\`onUpload\` is optional. The library does not call application APIs.

The renderer supports GFM, frontmatter, callouts, tasks, math, Mermaid with ELK layout, folds, TOC, footnotes, and syntax highlighting.
`,
  boards: `# Boards

Pass generic models and persist through callbacks. TSUI does not talk to a backend.

- Kanban cards: \`id\`, \`columnId\`, \`title\`
- Gantt rows: \`id\`, \`label\`, \`start\`, \`end\`, optional \`group\` and \`parentId\`
- Timeline events: \`id\`, \`title\`, \`at\`
- Scheduler events: \`id\`, \`title\`, ISO \`date\`

Dates are ISO \`YYYY-MM-DD\`. Times are \`HH:MM\`.
`,
  mcp: `# MCP

TSUI ships a local stdio MCP server, \`@tiag0ss/tsui-mcp\`. Install it from npm. It is not hosted.

\`\`\`bash
npx -y @tiag0ss/tsui-mcp
\`\`\`

\`\`\`json
{
  "mcpServers": {
    "tsui": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@tiag0ss/tsui-mcp"]
    }
  }
}
\`\`\`

Tools: \`list_components\`, \`search_docs\`, \`get_component_docs\`, \`get_guidelines\`.
`,
};

export function isGuidelineTopic(value: string): value is GuidelineTopic {
  return (GUIDELINE_TOPICS as readonly string[]).includes(value);
}

export function getGuidelines(topic?: string): string {
  if (!topic || topic === 'all') {
    return GUIDELINE_TOPICS.map((key) => GUIDELINES[key]).join('\n');
  }
  if (!isGuidelineTopic(topic)) {
    throw new Error(`Unknown topic "${topic}". Use one of: all, ${GUIDELINE_TOPICS.join(', ')}.`);
  }
  return GUIDELINES[topic];
}
