# @tiag0ss/tsui

Reusable React UI library with themes, forms, overlays, Markdown, Kanban, Gantt, and Timeline.

## Install

```bash
npm install @tiag0ss/tsui
```

`react` and `react-dom` `^19` are peer dependencies.

## Usage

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

Import compiled CSS once. Consumers do not need Tailwind.

Optional early theme script (prevents a flash of the wrong palette):

```ts
import { THEME_EARLY_APPLY_SCRIPT } from '@tiag0ss/tsui';
```

Inject `THEME_EARLY_APPLY_SCRIPT` in the document `<head>` before paint.

## Subpath exports

- `@tiag0ss/tsui` — components, theme, pickers, table, charts, and providers
- `@tiag0ss/tsui/styles.css` — tokens, palettes, components, Markdown preview
- `@tiag0ss/tsui/markdown` — `MarkdownEditor`, `MarkdownPreview`, `renderMarkdown`
- `@tiag0ss/tsui/kanban` — `KanbanBoard` and helpers
- `@tiag0ss/tsui/gantt` — `GanttChart` and layout helpers
- `@tiag0ss/tsui/timeline` — `Timeline`

## Themes

Wrap the tree in `ThemeProvider`. Mode is `system` | `light` | `dark`. Palettes are `synapse`, `catppuccin`, `ocean`, and `forest`. Preferences persist in `localStorage` (`themeMode`, `themePalette`, `colorVisionMode`).

Pickers: `ThemeModePicker`, `ThemePalettePicker`, `ColorVisionPicker`.

## Markdown

```tsx
import { MarkdownEditor, MarkdownPreview } from '@tiag0ss/tsui/markdown';

<MarkdownPreview markdown={source} />
<MarkdownEditor
  value={source}
  onChange={setSource}
  onUpload={async (file) => ({ url: await upload(file), name: file.name })}
/>
```

`onUpload` is optional. The library does not call application APIs.

## Boards

```tsx
import { KanbanBoard } from '@tiag0ss/tsui/kanban';
import { GanttChart } from '@tiag0ss/tsui/gantt';
import { Timeline } from '@tiag0ss/tsui/timeline';
```

Pass generic `columns` / `items` models and handle persistence in `onItemMove`, `onItemsChange`, and similar callbacks.

## Labels

Default UI strings are English (`Cancel`, `Confirm`, `Close`). Pass translated `labels` from the host app when needed.

## Development

```bash
pnpm install
pnpm dev
pnpm test
pnpm build
pnpm pack:check
```

## License

MIT
