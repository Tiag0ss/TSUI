<p align="center">
  <img src="./assets/logo.png" width="96" height="96" alt="TSUI logo" />
</p>

<h1 align="center">TSUI</h1>

<p align="center">
  React component library with themes, forms, overlays, Markdown, Kanban, Gantt, and Timeline.
</p>

<p align="center">
  <img alt="Version 0.1.0" src="https://img.shields.io/badge/version-0.1.0-0d9488" />
  <img alt="License MIT" src="https://img.shields.io/badge/license-MIT-0f172a" />
  <img alt="React 19" src="https://img.shields.io/badge/react-19-61dafb" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-ready-3178c6" />
  <img alt="CSS included" src="https://img.shields.io/badge/CSS-compiled-0369a1" />
</p>

<p align="center">
  <img src="./assets/readme-overview.png" alt="TSUI docs overview" width="100%" />
</p>

<p align="center">
  Compiled CSS · TypeScript types · ESM and CJS · Live docs playground
</p>

---

## Install

```bash
npm install @tiag0ss/tsui
```

```bash
pnpm add @tiag0ss/tsui
```

Requires **React 19** and **React DOM 19** as peer dependencies.

## Quick start

```tsx
import { Button, ThemeProvider } from '@tiag0ss/tsui';
import '@tiag0ss/tsui/styles.css';

export function App() {
  return (
    <ThemeProvider>
      <Button>Save</Button>
    </ThemeProvider>
  );
}
```

Import the stylesheet once. TSUI does not need Tailwind. Class names use `tsui-*`. Tokens use `--tsui-*`. Built files include `"use client"` for Next.js client trees.

## Gallery

<table>
  <tr>
    <td width="50%">
      <img src="./assets/readme-theme.png" alt="Theme pickers" />
      <p align="center"><strong>Themes</strong><br />Mode, palette, and color vision</p>
    </td>
    <td width="50%">
      <img src="./assets/readme-markdown.png" alt="Markdown editor" />
      <p align="center"><strong>Markdown</strong><br />Editor, preview, math, and Mermaid</p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="./assets/readme-kanban.png" alt="Kanban board" />
      <p align="center"><strong>Kanban</strong><br />Columns, filters, and drag and drop</p>
    </td>
    <td width="50%">
      <img src="./assets/readme-gantt.png" alt="Gantt chart" />
      <p align="center"><strong>Gantt</strong><br />Groups, parent rows, and scales</p>
    </td>
  </tr>
</table>

## Features

| | |
| --- | --- |
| **Components** | Inputs, data display, feedback, navigation, layout, overlays, utilities |
| **Themes** | `system` / `light` / `dark`, six palettes, color-vision filters |
| **Content** | Markdown editor and preview with GFM, math, and Mermaid |
| **Boards** | Kanban, Gantt, Timeline, Scheduler |
| **Docs** | Usage, props, and live examples grouped by type |
| **i18n** | English defaults, optional `labels` from the host app |

## Theme

<p align="center">
  <img src="./assets/readme-theme.png" alt="TSUI theme pickers" width="100%" />
</p>

`ThemeProvider` stores mode, palette, and color-vision preferences in `localStorage`.

| Setting | Values | Key |
| --- | --- | --- |
| Mode | `system` · `light` · `dark` | `themeMode` |
| Palette | `synapse` · `catppuccin` · `ocean` · `forest` · `ledger` · `ember` | `themePalette` |
| Color vision | `default` · `deuteranopia` · `protanopia` · `tritanopia` | `colorVisionMode` |

```tsx
import {
  ColorVisionPicker,
  ThemeModePicker,
  ThemePalettePicker,
  ThemeProvider,
  useTheme,
} from '@tiag0ss/tsui';

function Appearance() {
  const { mode, palette, colorVision, setMode, setPalette, setColorVision } = useTheme();
  return (
    <>
      <ThemeModePicker mode={mode} onChange={setMode} />
      <ThemePalettePicker palette={palette} onChange={setPalette} />
      <ColorVisionPicker mode={colorVision} onChange={setColorVision} />
    </>
  );
}
```

Default palette is `synapse`. Inject `THEME_EARLY_APPLY_SCRIPT` in `<head>` before paint to avoid a flash of the wrong theme.

```ts
import { THEME_EARLY_APPLY_SCRIPT } from '@tiag0ss/tsui';
```

## Components

<table>
  <tr>
    <th>Inputs</th>
    <th>Data display</th>
  </tr>
  <tr>
    <td>
      Button, Icon button, Button group, FAB, Speed dial, Split button<br />
      Text box, Text area, Password, Number field, Field, Label<br />
      Input mask, OTP, Knob, Float label, Key filter, Input group<br />
      Checkbox, Radio, Switch, Select, Multi select<br />
      Slider, Range slider, Rating, Toggle button, Chip, Transfer list<br />
      Date / time / range pickers, Multi date<br />
      Color picker, File uploader, Multi input, Search, Variant management
    </td>
    <td>
      Typography, Badge, Avatar, Avatar group, List, Data view, Order list<br />
      Table, Tree view, Organization chart, Accordion<br />
      Image list, Carousel, Media gallery, Compare, Icon<br />
      Meter group, Inplace, Terminal, Object status, KPI headers<br />
      Charts (bar, line, radar, heatmap, gauge)<br />
      Dates are ISO <code>YYYY-MM-DD</code>. Times are <code>HH:MM</code>.
    </td>
  </tr>
  <tr>
    <th>Feedback & navigation</th>
    <th>Layout & overlays</th>
  </tr>
  <tr>
    <td>
      Banner, Toast, Tooltip, Spinner, Progress, Skeleton, Empty state<br />
      Notification list, Message view<br />
      Sidebar, App bar, Shell bar, Breadcrumbs, Pagination<br />
      Stepper, Wizard, Tabs, Menubar, Dropdown, Context menu
    </td>
    <td>
      Box, Stack, Grid, Paper, Card, Toolbar, Form, Filter bar<br />
      Scroll area, Animate on scroll<br />
      Page, Dynamic page, Object page, Flexible columns<br />
      Modal, Drawer, Popover, Lightbox, Action sheet<br />
      Focus trap, Overlay manager<br />
      Select dialog, View settings, User settings<br />
      Overlays portal to <code>document.body</code>.
    </td>
  </tr>
</table>

## Markdown

<p align="center">
  <img src="./assets/readme-markdown.png" alt="TSUI Markdown editor" width="100%" />
</p>

```tsx
import { MarkdownEditor, MarkdownPreview, renderMarkdown } from '@tiag0ss/tsui/markdown';

<MarkdownPreview markdown={source} />

<MarkdownEditor
  value={source}
  onChange={setSource}
  defaultMode="split"
  onUpload={async (file) => ({ url: await upload(file), name: file.name })}
/>
```

`onUpload` is optional. The library does not call application APIs.

Supports GFM, frontmatter, callouts, tasks, math, Mermaid with ELK layout, folds, TOC, footnotes, and syntax highlighting.

## Boards

<table>
  <tr>
    <td width="50%">
      <img src="./assets/readme-kanban.png" alt="TSUI Kanban" />
    </td>
    <td width="50%">
      <img src="./assets/readme-gantt.png" alt="TSUI Gantt" />
    </td>
  </tr>
</table>

Pass generic models and persist through callbacks. TSUI does not talk to a backend.

```tsx
import { KanbanBoard } from '@tiag0ss/tsui/kanban';
import { GanttChart } from '@tiag0ss/tsui/gantt';
import { Timeline } from '@tiag0ss/tsui/timeline';
import { Scheduler } from '@tiag0ss/tsui';

<KanbanBoard columns={columns} items={items} onItemMove={(payload) => setItems(payload.items)} />
<GanttChart items={ganttItems} editable onItemsChange={setGanttItems} />
<Timeline items={events} />
<Scheduler events={calendarEvents} />
```

| Surface | Model |
| --- | --- |
| Kanban | `id`, `columnId`, `title` |
| Gantt | `id`, `label`, `start`, `end`, optional `group` and `parentId` |
| Timeline | `id`, `title`, `at` |
| Scheduler | `id`, `title`, ISO `date` |

## Labels

Default strings are English. Pass translated `labels` when needed.

```tsx
<KanbanBoard labels={{ search: 'Pesquisar', allColumns: 'Todas as colunas' }} />
<GanttChart labels={{ today: 'Hoje', month: 'Mês' }} />
<MarkdownEditor labels={{ edit: 'Editar', preview: 'Pré-visualizar' }} />
<SearchableSelect value={role} onChange={setRole} options={roles} labels={{ placeholder: 'Selecionar', search: 'Pesquisar' }} />
<Table columns={columns} rows={rows} labels={{ columns: 'Colunas', empty: 'Sem linhas', search: 'Pesquisar' }} />
<DatePicker value={date} onChange={setDate} labels={{ previousMonth: 'Mês anterior', nextMonth: 'Mês seguinte' }} />
```

## Exports

| Import | Contents |
| --- | --- |
| `@tiag0ss/tsui` | Components, theme, charts, Markdown, boards |
| `@tiag0ss/tsui/styles.css` | Compiled stylesheet, highlight.js, KaTeX |
| `@tiag0ss/tsui/markdown` | Editor, preview, `renderMarkdown` |
| `@tiag0ss/tsui/kanban` | `KanbanBoard` and helpers |
| `@tiag0ss/tsui/gantt` | `GanttChart` and layout helpers |
| `@tiag0ss/tsui/timeline` | `Timeline` |

## Docs

```bash
pnpm install
pnpm dev
```

Open [http://127.0.0.1:5177/](http://127.0.0.1:5177/) for the component catalogue.

## MCP

`@tiag0ss/tsui-mcp` is a local stdio MCP server for TSUI documentation. Install it from npm. The client starts the process and talks over stdin/stdout. There is no hosted endpoint.

```bash
npx -y @tiag0ss/tsui-mcp
```

```json
{
  "mcpServers": {
    "tsui": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@tiag0ss/tsui-mcp"]
    }
  }
}
```

Tools: `list_components`, `search_docs`, `get_component_docs`, `get_guidelines`.

## Development

| Script | Purpose |
| --- | --- |
| `pnpm dev` | Docs playground |
| `pnpm test` | Vitest |
| `pnpm typecheck` | TypeScript |
| `pnpm build` | ESM, CJS, types, compiled CSS |
| `pnpm pack:check` | Dry-run npm pack |
| `pnpm mcp:build` | Build the local MCP server |
| `pnpm mcp:test` | MCP unit tests |

Published files: `dist`, `assets`, `README.md`, `LICENSE`.

## License

<p>
  <img alt="License MIT" src="https://img.shields.io/badge/license-MIT-0f172a" />
</p>

MIT © 2026 Tiag0ss. See [LICENSE](./LICENSE).

Icons are the full [Lucide](https://lucide.dev) set, used through `lucide-react`. Pass a Lucide name such as `pizza` or `house` to `Icon`. Lucide is ISC-licensed; some of its icons come from Feather and are MIT-licensed.

`LICENSE` also keeps the notices for KaTeX CSS and fonts, and for the highlight.js stylesheet, which ship inside the published package. Other runtime libraries stay external dependencies and keep their own license files.
