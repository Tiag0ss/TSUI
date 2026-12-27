<p align="center">
  <img src="./assets/logo.png" width="96" height="96" alt="TSUI logo" />
</p>

<h1 align="center">TSUI</h1>

<p align="center">
  React component library with themes, forms, overlays, Markdown, Kanban, Gantt, and Timeline.
</p>

<p align="center">
  <img alt="Version 0.1.2" src="https://img.shields.io/badge/version-0.1.2-0d9488" />
  <img alt="License MIT" src="https://img.shields.io/badge/license-MIT-0f172a" />
  <img alt="React 19" src="https://img.shields.io/badge/react-19-61dafb" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-ready-3178c6" />
  <img alt="CSS included" src="https://img.shields.io/badge/CSS-compiled-0369a1" />
  <img alt="CI" src="https://github.com/Tiag0ss/TSUI/actions/workflows/ci.yml/badge.svg" />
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

Set `dir="rtl"` on `html` or a wrapping element when the page is right-to-left. The compiled stylesheet includes the RTL overrides.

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
| **Forms** | `Field` wires id, hint, and error. `Form` accepts `errors` and `onSubmit` |
| **Tables** | Sort, search, paging, density, columns, pin, tree rows, persist |
| **Themes** | `system` / `light` / `dark`, six palettes, color-vision filters |
| **Content** | Markdown editor and preview with GFM, math, and Mermaid |
| **Boards** | Kanban, Gantt, Timeline, Scheduler |
| **Docs** | Usage, props, and live examples grouped by type |
| **i18n** | English defaults, optional `labels` and control strings from the host app |
| **RTL** | `[dir='rtl']` styles ship in `@tiag0ss/tsui/styles.css` |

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

## Forms

Wrap controls in `Field` so the label, hint, and error share an id. Built-in inputs read that context.

```tsx
import { Field, Form, FormItem, TextBox } from '@tiag0ss/tsui';

<Field label="Name" hint="As it should appear" error={nameError}>
  <TextBox value={name} onChange={(event) => setName(event.target.value)} />
</Field>

<Form errors={errors} onSubmit={handleSubmit}>
  <FormItem label="Email" name="email" required>
    <TextBox />
  </FormItem>
</Form>
```

`Form` calls `preventDefault` when `onSubmit` is set. `FormItem` reads `errors[name]` from the parent form when `error` is omitted.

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
      Date / time / range pickers, Multi date, Dynamic date range<br />
      Inline fields, Calendar legend<br />
      Color picker, Color palette, File uploader, Upload collection<br />
      Multi input, Search, Saved views
    </td>
    <td>
      Typography, Badge, Count badge, Segmented tag badge<br />
      Avatar, Avatar group, Avatar badge, List, Data view, Order list<br />
      Table, Tree view, Organization chart, Accordion<br />
      Image list, Carousel, Media gallery, Compare, Icon<br />
      Meter group, Inplace, Terminal, Status text, Expandable text<br />
      Metric header, Metric stat, KPI headers<br />
      Charts (bar, line, area, scatter, pie, radar, heatmap, gauge)<br />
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
      Page loading skeleton, Notification list, Validation list<br />
      Sidebar, App bar, App header, App switcher, User menu<br />
      Breadcrumbs, Pagination, Bottom navigation, Link<br />
      Stepper, Wizard, Tabs, Menubar, Dropdown, Context menu
    </td>
    <td>
      Box, Stack, Grid, Paper, Card, Card header, Divider, Toolbar<br />
      Form, Filter toolbar, Scroll area, Animate on scroll, Splitter<br />
      Container, Bar, Page, Panel, Scroll page, Side content<br />
      Detail page, Column layout, Navigation layout, Auth shell<br />
      Page chrome, Sticky actions, Masonry, Hero banner<br />
      Modal, Message box, Prompt modal, What's new, Drawer<br />
      Popover, Lightbox, Mermaid lightbox, Action sheet<br />
      Focus trap, Overlay manager, Barcode scanner<br />
      Picker dialog, View settings, User settings<br />
      Overlays portal to <code>document.body</code>.
    </td>
  </tr>
</table>

Select is `SearchableSelect`. Use `editable` for typed suggestions and `inline` for an always-visible list. Option values keep their original `string` or `number` type.

## Table

`Table` stays a simple sortable grid until you turn on tools.

```tsx
import { Table } from '@tiag0ss/tsui';

<Table
  columns={columns}
  rows={rows}
  persistKey="people"
  densityControl
  columnPicker
  searchable
  pageSize={10}
/>
```

`searchable`, `pageSize`, `groupBy`, or `getChildren` switch on the grid tools. `persistKey` stores density, hidden columns, pin, order, widths, and sort in `localStorage`. Columns can pin left or right. Tree rows use `getChildren`. Aggregations sit in the footer.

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

Default strings are English. Pass translated `labels` when needed. Overlay and icon controls also accept strings such as `closeLabel`, `showLabel`, and `hideLabel`.

```tsx
<KanbanBoard labels={{ search: 'Pesquisar', allColumns: 'Todas as colunas' }} />
<GanttChart labels={{ today: 'Hoje', month: 'Mês' }} />
<MarkdownEditor labels={{ edit: 'Editar', preview: 'Pré-visualizar' }} />
<SearchableSelect value={role} onChange={setRole} options={roles} labels={{ placeholder: 'Selecionar', search: 'Pesquisar' }} />
<Table columns={columns} rows={rows} labels={{ columns: 'Colunas', empty: 'Sem linhas', search: 'Pesquisar' }} />
<DatePicker value={date} onChange={setDate} labels={{ previousMonth: 'Mês anterior', nextMonth: 'Mês seguinte' }} />
<Pagination page={page} count={count} onChange={setPage} labels={{ previous: 'Anterior', next: 'Seguinte' }} />
<Modal open={open} onClose={close} closeLabel="Fechar" title="Detalhe">…</Modal>
<PasswordInput showLabel="Mostrar" hideLabel="Ocultar" />
```

| Prop | Surfaces |
| --- | --- |
| `labels` | Kanban, Gantt, Markdown editor, Select, Multi select, Table, Date pickers, Pagination |
| `closeLabel` | Modal, Drawer, Image lightbox |
| `showLabel` / `hideLabel` | Password, Filter toolbar |
| `decreaseLabel` / `increaseLabel` | Number field |
| `collapseLabel` / `expandLabel` | Tree view |
| `scopeLabel` | Search |

## Exports

| Import | Contents |
| --- | --- |
| `@tiag0ss/tsui` | Components, theme, charts, Markdown, boards |
| `@tiag0ss/tsui/styles.css` | Compiled stylesheet, RTL overrides, highlight.js, KaTeX |
| `@tiag0ss/tsui/markdown` | Editor, preview, `renderMarkdown` |
| `@tiag0ss/tsui/kanban` | `KanbanBoard` and helpers |
| `@tiag0ss/tsui/gantt` | `GanttChart` and layout helpers |
| `@tiag0ss/tsui/timeline` | `Timeline` |

## Docs

```bash
pnpm install
pnpm dev
```

Open [http://127.0.0.1:5177/](http://127.0.0.1:5177/) for the component catalogue. The playground installs `@tiag0ss/tsui` from npm and listens on `PORT` from `.env` (default `5177`). It fails if that port is already in use. Copy `.env.example` to `.env` to change it.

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
| `pnpm dev` | Docs playground using `@tiag0ss/tsui` from npm |
| `pnpm docs:build` | Static playground and templates in `playground/dist` |
| `pnpm docs:preview` | Preview the static playground build |
| `pnpm test` | Vitest |
| `pnpm typecheck` | TypeScript |
| `pnpm build` | ESM, CJS, types, compiled CSS |
| `pnpm pack:check` | Dry-run npm pack |
| `pnpm mcp:build` | Build the local MCP server |
| `pnpm mcp:test` | MCP unit tests |
| `pnpm mcp:smoke` | MCP stdio smoke test |
| `pnpm generate:icons` | Refresh Lucide icon names |

GitHub Actions runs typecheck, tests, build, and MCP tests on push and pull request.

Published files: `dist`, `assets`, `README.md`, `LICENSE`.

## License

<p>
  <img alt="License MIT" src="https://img.shields.io/badge/license-MIT-0f172a" />
</p>

MIT © 2026 Tiag0ss. See [LICENSE](./LICENSE).

Icons are the full [Lucide](https://lucide.dev) set, used through `lucide-react`. Pass a Lucide name such as `pizza` or `house` to `Icon`. Lucide is ISC-licensed; some of its icons come from Feather and are MIT-licensed.

`LICENSE` also keeps the notices for KaTeX CSS and fonts, and for the highlight.js stylesheet, which ship inside the published package. Other runtime libraries stay external dependencies and keep their own license files.
