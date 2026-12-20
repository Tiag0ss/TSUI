import { GENERATED_PROPS } from './catalogProps';

export type DocProp = {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
};

export type DocEntry = {
  id: string;
  title: string;
  group: string;
  summary: string;
  importPath?: string;
  importNames?: string[];
  usage?: string;
  props?: DocProp[];
  notes?: string[];
  keywords?: string[];
  index?: boolean;
  hidden?: boolean;
};

export const DOC_GROUPS = [
  'Getting started',
  'Theme',
  'Icons',
  'Inputs',
  'Data display',
  'Feedback',
  'Navigation',
  'Layout',
  'Overlays',
  'Utilities',
  'Content',
  'Boards',
] as const;

export const CATALOG: DocEntry[] = [
  {
    id: 'overview',
    title: 'Overview',
    group: 'Getting started',
    summary: 'TSUI is a React component library with themes, forms, overlays, Markdown, boards, and a local MCP server. Start from installation, then browse components by type.',
  },
  {
    id: 'installation',
    title: 'Installation',
    group: 'Getting started',
    summary: 'Install the package, import styles, and wrap the tree in ThemeProvider.',
    usage: `npm install @tiag0ss/tsui

import { Button, ThemeProvider } from '@tiag0ss/tsui';
import '@tiag0ss/tsui/styles.css';

export function App() {
  return (
    <ThemeProvider>
      <Button>Save</Button>
    </ThemeProvider>
  );
}`,
    notes: [
      'react and react-dom ^19 are peer dependencies.',
      'Optional early theme script: THEME_EARLY_APPLY_SCRIPT, injected in <head> before paint.',
      'Subpath exports: @tiag0ss/tsui/markdown, /kanban, /gantt, /timeline, /styles.css.',
      'Optional docs server: npx -y @tiag0ss/tsui-mcp. See the MCP page.',
    ],
  },
  {
    id: 'mcp',
    title: 'MCP',
    group: 'Getting started',
    summary: 'Local stdio MCP server for TSUI documentation. Install it from npm. The editor starts the process. There is no hosted endpoint.',
    usage: `npx -y @tiag0ss/tsui-mcp

{
  "mcpServers": {
    "tsui": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@tiag0ss/tsui-mcp"]
    }
  }
}`,
    notes: [
      'Install @tiag0ss/tsui-mcp from npm. It is a separate package from @tiag0ss/tsui.',
      'The server speaks MCP over stdin and stdout. It is not a network service.',
      'No API key is required.',
      'Tools: list_components, search_docs, get_component_docs, get_guidelines.',
    ],
  },
  {
    id: 'theme',
    title: 'Theme',
    group: 'Theme',
    summary: 'ThemeProvider stores mode, palette, and color-vision preferences. Mode is system, light, or dark. Palettes are synapse, catppuccin, ocean, forest, ledger, and ember.',
    importPath: '@tiag0ss/tsui',
    importNames: ['ThemeProvider', 'useTheme', 'ThemeModePicker', 'ThemePalettePicker', 'ColorVisionPicker'],
    usage: `<ThemeModePicker mode={mode} onChange={setMode} />
<ThemePalettePicker palette={palette} onChange={setPalette} />
<ColorVisionPicker mode={colorVision} onChange={setColorVision} />`,
    props: [
      { name: 'mode', type: "'system' | 'light' | 'dark'", description: 'Current theme mode.' },
      { name: 'palette', type: "'synapse' | 'catppuccin' | 'ocean' | 'forest' | 'ledger' | 'ember'", description: 'Current color palette.' },
      { name: 'colorVision', type: "'default' | 'deuteranopia' | 'protanopia' | 'tritanopia'", description: 'Optional color-vision filter.' },
    ],
    notes: ['Preferences persist in localStorage: themeMode, themePalette, colorVisionMode.'],
  },
  {
    id: 'icons',
    title: 'Icons',
    group: 'Icons',
    summary: 'Searchable list of the full Lucide icon set, grouped by letter.',
    importPath: '@tiag0ss/tsui',
    importNames: ['ICON_NAMES', 'ICON_GROUPS', 'Icon'],
    usage: `<TextBox value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search icons" />
{ICON_GROUPS.map((group) => ({
  ...group,
  names: group.names.filter((name) => !query || name.includes(query) || group.title.toLowerCase().includes(query)),
}))
  .filter((group) => group.names.length)
  .map((group) => (
    <section key={group.id}>
      <h4>{group.title}</h4>
      {group.names.map((name) => (
        <button key={name} type="button" title={\`Copy \${name}\`} onClick={() => navigator.clipboard.writeText(name)}>
          <Icon name={name} size={22} />
          <span>{name}</span>
        </button>
      ))}
    </section>
  ))}`,
    keywords: ['lucide', 'icons', 'gallery', 'search', 'glyph'],
    notes: ['The Icon component page documents props and a short usage example.', 'Click a tile to copy the Lucide icon name.', 'ICON_NAMES lists every canonical Lucide name.'],
  },

  {
    id: 'inputs',
    title: 'Inputs',
    group: 'Inputs',
    index: true,
    summary: 'Form controls and actions for text, choice, selection, dates, color, and files. Pair fields with Field for labels, hints, and errors.',
  },
  {
    id: 'button',
    title: 'Button',
    group: 'Inputs',
    summary: 'Primary action control with variants, sizes, icons, and a loading state.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Button'],
    usage: `<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>
<Button size="sm">Small</Button>
<Button loading={loading} onClick={save}>Save</Button>`,
    props: [
      { name: 'variant', type: "'primary' | 'secondary' | 'ghost' | 'danger' | 'toolbar'", defaultValue: "'primary'", description: 'Visual style.' },
      { name: 'size', type: "'sm' | 'md'", defaultValue: "'md'", description: 'Control height. Toolbar ignores size.' },
      { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Shows a spinner and disables the button.' },
      { name: 'icon', type: 'ReactNode', description: 'Optional leading icon.' },
      { name: 'disabled', type: 'boolean', description: 'Disables interaction.' },
    ],
  },
  {
    id: 'icon-button',
    title: 'Icon button',
    group: 'Inputs',
    summary: 'Square icon-only button. The label is required for accessibility.',
    importPath: '@tiag0ss/tsui',
    importNames: ['IconButton'],
    usage: `<IconButton label="Search" icon={<Icon name="search" />} />
<IconButton label="Close" icon={<Icon name="x" />} />
<IconButton label="Settings" icon={<Icon name="settings" />} />`,
    props: [
      { name: 'label', type: 'string', description: 'Accessible name, also used as title.' },
      { name: 'icon', type: 'ReactNode', description: 'Icon content. Prefer Icon over text glyphs.' },
      { name: 'disabled', type: 'boolean', description: 'Disables the button.' },
      { name: 'onClick', type: '(event) => void', description: 'Click handler.' },
    ],
  },
  {
    id: 'button-group',
    title: 'Button group',
    group: 'Inputs',
    summary: 'Joins related buttons into one segmented control.',
    importPath: '@tiag0ss/tsui',
    importNames: ['ButtonGroup', 'Button'],
    usage: `<ButtonGroup>
  <Button variant="secondary">Day</Button>
  <Button variant="secondary">Week</Button>
  <Button variant="secondary">Month</Button>
</ButtonGroup>`,
    props: [
      { name: 'orientation', type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'", description: 'Layout direction.' },
    ],
  },
  {
    id: 'fab',
    title: 'FAB',
    group: 'Inputs',
    summary: 'Primary floating action, usually create. Place it over a positioned page region.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Fab'],
    usage: `<div style={{ position: 'relative', minHeight: 220 }}>
  <Fab anchor="end" label="Create" onClick={create} />
</div>
<Fab variant="extended" label="New message" onClick={create} />`,
    props: [
      { name: 'label', type: 'string', description: 'Accessible name. Also shown when variant is extended.' },
      { name: 'icon', type: 'ReactNode', description: 'Icon content. Defaults to plus.' },
      { name: 'variant', type: "'circular' | 'extended'", defaultValue: "'circular'", description: 'Round icon button or pill with label.' },
      { name: 'anchor', type: "'inline' | 'end'", defaultValue: "'inline'", description: 'end pins the button to the bottom-right of a relative parent.' },
      { name: 'onClick', type: '(event) => void', description: 'Runs the primary action.' },
    ],
    notes: ['FAB is the single most important action on a surface, such as Create or Compose. Use Speed dial when several related actions share that slot.'],
  },
  {
    id: 'speed-dial',
    title: 'Speed dial',
    group: 'Inputs',
    summary: 'Expandable floating menu of related actions.',
    importPath: '@tiag0ss/tsui',
    importNames: ['SpeedDial'],
    usage: `<div style={{ position: 'relative', minHeight: 220 }}>
  <SpeedDial
    anchor="end"
    actions={[
      { id: 'note', label: 'Note', icon: <Icon name="square-pen" size={16} />, onClick: createNote },
      { id: 'task', label: 'Task', icon: <Icon name="check" size={16} />, onClick: createTask },
      { id: 'file', label: 'File', icon: <Icon name="file" size={16} />, onClick: createFile },
    ]}
  />
</div>`,
    props: [
      { name: 'actions', type: 'SpeedDialAction[]', description: 'Items with id, label, optional icon, and onClick.' },
      { name: 'label', type: 'string', defaultValue: "'Actions'", description: 'Accessible name of the main button.' },
      { name: 'icon', type: 'ReactNode', description: 'Icon of the closed button.' },
      { name: 'anchor', type: "'inline' | 'end'", defaultValue: "'inline'", description: 'end pins the dial to the bottom-right of a relative parent.' },
    ],
    notes: ['Give the parent position: relative so the dial can float above the content.'],
  },
  {
    id: 'text-box',
    title: 'Text box',
    group: 'Inputs',
    summary: 'Single-line text field. Accepts native input attributes plus invalid, prefix, and suffix.',
    importPath: '@tiag0ss/tsui',
    importNames: ['TextBox', 'Field'],
    usage: `const [email, setEmail] = useState('ada@example.com');
const invalid = email.length > 0 && !email.includes('@');
<Field label="Email" htmlFor="doc-email" error={invalid ? 'Enter a valid email address.' : undefined}>
  <TextBox id="doc-email" type="email" value={email} invalid={invalid} onChange={(event) => setEmail(event.target.value)} />
</Field>`,
    props: [
      { name: 'invalid', type: 'boolean', description: 'Marks the field as invalid.' },
      { name: 'prefix', type: 'ReactNode', description: 'Content before the input.' },
      { name: 'suffix', type: 'ReactNode', description: 'Content after the input.' },
    ],
  },
  {
    id: 'text-area',
    title: 'Text area',
    group: 'Inputs',
    summary: 'Multiline text field with optional auto-resize.',
    importPath: '@tiag0ss/tsui',
    importNames: ['TextArea'],
    usage: `const [notes, setNotes] = useState('Ship the docs with realistic copy.');
<TextArea rows={4} autoResize value={notes} onChange={(event) => setNotes(event.target.value)} />`,
    props: [
      { name: 'autoResize', type: 'boolean', description: 'Grows with content.' },
      { name: 'invalid', type: 'boolean', description: 'Marks the field as invalid.' },
    ],
  },
  {
    id: 'password',
    title: 'Password input',
    group: 'Inputs',
    summary: 'Password field with a discreet eye icon to show or hide the value.',
    importPath: '@tiag0ss/tsui',
    importNames: ['PasswordInput'],
    usage: `<PasswordInput value={password} onChange={(event) => setPassword(event.target.value)} />`,
    props: [
      { name: 'preventAutofill', type: 'boolean', defaultValue: 'false', description: 'Keeps the field read-only until focus to reduce autofill.' },
    ],
  },
  {
    id: 'number-field',
    title: 'Number field',
    group: 'Inputs',
    summary: 'Numeric input with increment and decrement buttons.',
    importPath: '@tiag0ss/tsui',
    importNames: ['NumberField'],
    usage: `const [qty, setQty] = useState(3);\n<NumberField value={qty} onChange={setQty} min={0} max={12} />`,
    props: [
      { name: 'value', type: 'number', description: 'Current value.' },
      { name: 'onChange', type: '(value: number) => void', description: 'Called with the next value.' },
      { name: 'min', type: 'number', description: 'Lower bound.' },
      { name: 'max', type: 'number', description: 'Upper bound.' },
      { name: 'step', type: 'number', defaultValue: '1', description: 'Increment step.' },
    ],
  },
  {
    id: 'field',
    title: 'Field',
    group: 'Inputs',
    summary: 'Label, control, hint, and error wrapper for form fields.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Field', 'Label'],
    usage: `<Field label="Full name" htmlFor="doc-name" required hint="Shown on comments and assignments.">
  <TextBox id="doc-name" defaultValue="Ada Lovelace" />
</Field>`,
    props: [
      { name: 'label', type: 'ReactNode', description: 'Field label.' },
      { name: 'htmlFor', type: 'string', description: 'Associates the label with a control id.' },
      { name: 'required', type: 'boolean', description: 'Shows a required marker.' },
      { name: 'hint', type: 'ReactNode', description: 'Helper text, hidden when error is set.' },
      { name: 'error', type: 'ReactNode', description: 'Validation message.' },
    ],
  },
  {
    id: 'checkbox',
    title: 'Checkbox',
    group: 'Inputs',
    summary: 'Themed checkbox with an optional label. CheckboxGroup stacks related options.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Checkbox', 'CheckboxGroup'],
    usage: `<CheckboxGroup>
  <Checkbox label="Comments" defaultChecked />
  <Checkbox label="Mentions" defaultChecked />
  <Checkbox label="Digest" />
</CheckboxGroup>`,
    props: [
      { name: 'label', type: 'ReactNode', description: 'Visible label.' },
      { name: 'checked', type: 'boolean', description: 'Controlled checked state.' },
      { name: 'indeterminate', type: 'boolean', description: 'Shows a mixed selection mark.' },
      { name: 'direction', type: "'row' | 'column'", defaultValue: "'column'", description: 'CheckboxGroup layout.' },
    ],
  },
  {
    id: 'radio',
    title: 'Radio',
    group: 'Inputs',
    summary: 'Themed radio button. RadioGroup renders a named set of options.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Radio', 'RadioGroup'],
    usage: `<RadioGroup
  name="plan"
  value={plan}
  onChange={setPlan}
  direction="row"
  options={[
    { value: 'personal', label: 'Personal' },
    { value: 'team', label: 'Team' },
    { value: 'enterprise', label: 'Enterprise' },
  ]}
/>`,
    props: [
      { name: 'name', type: 'string', description: 'Shared radio group name.' },
      { name: 'value', type: 'string', description: 'Selected option value.' },
      { name: 'options', type: 'RadioOption[]', description: 'Options with value, label, and optional disabled.' },
      { name: 'direction', type: "'row' | 'column'", defaultValue: "'column'", description: 'RadioGroup layout.' },
    ],
  },
  {
    id: 'switch',
    title: 'Switch',
    group: 'Inputs',
    summary: 'On/off control with an optional label.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Switch'],
    usage: `<Switch label="Weekly digest" checked={digest} onChange={(event) => setDigest(event.target.checked)} />`,
    props: [
      { name: 'label', type: 'ReactNode', description: 'Visible label.' },
      { name: 'checked', type: 'boolean', description: 'Controlled state.' },
    ],
  },
  {
    id: 'select',
    title: 'Select',
    group: 'Inputs',
    summary: 'Searchable single select with optional groups and subtitles.',
    importPath: '@tiag0ss/tsui',
    importNames: ['SearchableSelect'],
    usage: `<SearchableSelect
  value={role}
  onChange={setRole}
  options={[
    { value: 'admin', label: 'Admin', subtitle: 'Full access' },
    { value: 'editor', label: 'Editor', subtitle: 'Can publish' },
    { value: 'viewer', label: 'Viewer', subtitle: 'Read only' },
  ]}
/>`,
    props: [
      { name: 'value', type: 'string | number', description: 'Selected value.' },
      { name: 'onChange', type: '(value: string) => void', description: 'Called with the selected value as a string.' },
      { name: 'options', type: 'SelectOption[]', description: 'Options with value, label, group, and subtitle.' },
      { name: 'placeholder', type: 'string', defaultValue: "'Select'", description: 'Empty trigger text.' },
      { name: 'disabled', type: 'boolean', description: 'Disables the control.' },
    ],
  },
  {
    id: 'multi-select',
    title: 'Multi select',
    group: 'Inputs',
    summary: 'Searchable multi select that shows selected values as chips. Can create new options.',
    importPath: '@tiag0ss/tsui',
    importNames: ['SearchableMultiSelect'],
    usage: `const [tags, setTags] = useState(['ui', 'docs']);
<SearchableMultiSelect
  values={tags}
  onChange={setTags}
  allowCreate
  onCreateOption={createLabel}
  options={[
    { value: 'ui', label: 'UI' },
    { value: 'docs', label: 'Docs' },
    { value: 'infra', label: 'Infra' },
  ]}
/>`,
    props: [
      { name: 'values', type: 'Array<string | number>', description: 'Selected values.' },
      { name: 'onChange', type: '(values) => void', description: 'Called with the next selection.' },
      { name: 'options', type: 'SelectOption[]', description: 'Available options.' },
      { name: 'allowCreate', type: 'boolean', description: 'Lets the user add a missing option.' },
      { name: 'onCreateOption', type: '(label: string) => void', description: 'Called when a new option is created.' },
    ],
  },
  {
    id: 'autocomplete',
    title: 'Autocomplete',
    group: 'Inputs',
    summary: 'Text field with a suggestion list. freeSolo allows values outside the option list.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Autocomplete'],
    usage: `<Autocomplete
  value={query}
  onChange={setQuery}
  freeSolo
  options={[
    { value: 'table', label: 'Table' },
    { value: 'chip', label: 'Chip' },
    { value: 'stepper', label: 'Stepper' },
  ]}
/>`,
    props: [
      { name: 'value', type: 'string', description: 'Current text.' },
      { name: 'onChange', type: '(value: string) => void', description: 'Called as the user types or picks an option.' },
      { name: 'options', type: 'AutocompleteOption[]', description: 'Suggestions.' },
      { name: 'freeSolo', type: 'boolean', description: 'Allows arbitrary text.' },
    ],
  },
  {
    id: 'slider',
    title: 'Slider',
    group: 'Inputs',
    summary: 'Range input with an optional label and live value.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Slider'],
    usage: `const [volume, setVolume] = useState(40);\n<Slider label="Volume" value={volume} onChange={setVolume} />`,
    props: [
      { name: 'value', type: 'number', description: 'Current value.' },
      { name: 'onChange', type: '(value: number) => void', description: 'Called with the next value.' },
      { name: 'min', type: 'number', defaultValue: '0', description: 'Lower bound.' },
      { name: 'max', type: 'number', defaultValue: '100', description: 'Upper bound.' },
      { name: 'label', type: 'string', description: 'Visible label.' },
    ],
  },
  {
    id: 'rating',
    title: 'Rating',
    group: 'Inputs',
    summary: 'Star rating control.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Rating'],
    usage: `const [score, setScore] = useState(4);\n<Rating value={score} onChange={setScore} />`,
    props: [
      { name: 'value', type: 'number', description: 'Current score.' },
      { name: 'onChange', type: '(value: number) => void', description: 'Called when a star is chosen.' },
      { name: 'max', type: 'number', defaultValue: '5', description: 'Number of stars.' },
      { name: 'readOnly', type: 'boolean', description: 'Disables interaction.' },
    ],
  },
  {
    id: 'toggle-button',
    title: 'Toggle button',
    group: 'Inputs',
    summary: 'Segmented toggle. Exclusive mode keeps one value; otherwise the value is an array.',
    importPath: '@tiag0ss/tsui',
    importNames: ['ToggleButton', 'ToggleButtonGroup'],
    usage: `<ToggleButtonGroup value={align} onChange={setAlign}>
  <ToggleButton value="left">Left</ToggleButton>
  <ToggleButton value="center">Center</ToggleButton>
  <ToggleButton value="right">Right</ToggleButton>
</ToggleButtonGroup>
<ToggleButtonGroup exclusive={false} value={marks} onChange={setMarks}>
  <ToggleButton value="bold">Bold</ToggleButton>
  <ToggleButton value="italic">Italic</ToggleButton>
</ToggleButtonGroup>`,
    props: [
      { name: 'value', type: 'string | string[]', description: 'Selected value or values.' },
      { name: 'exclusive', type: 'boolean', defaultValue: 'true', description: 'Single selection when true.' },
      { name: 'onChange', type: '(value) => void', description: 'Called with the next selection.' },
    ],
  },
  {
    id: 'chip',
    title: 'Chip',
    group: 'Inputs',
    summary: 'Compact label that can be selected, clicked, or deleted.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Chip'],
    usage: `<Chip label="UI" onDelete={() => remove('UI')} />
<Chip label="Docs" onDelete={() => remove('Docs')} />
<Chip label="Infra" onDelete={() => remove('Infra')} />
<Chip label="Selected" selected />`,
    props: [
      { name: 'label', type: 'ReactNode', description: 'Chip text.' },
      { name: 'selected', type: 'boolean', description: 'Selected appearance.' },
      { name: 'onClick', type: '() => void', description: 'Makes the chip clickable.' },
      { name: 'onDelete', type: '() => void', description: 'Shows a remove button.' },
    ],
  },
  {
    id: 'transfer-list',
    title: 'Transfer list',
    group: 'Inputs',
    summary: 'Moves items between available and selected lists.',
    importPath: '@tiag0ss/tsui',
    importNames: ['TransferList'],
    usage: `<TransferList
  left={[{ id: 'a', label: 'Alpha' }, { id: 'b', label: 'Beta' }]}
  right={[{ id: 'c', label: 'Gamma' }]}
  onChange={setTransfer}
/>`,
    notes: ['Click an item or drag it to the other list. Move all and Remove all move every item.'],
    props: [
      { name: 'left', type: 'Array<{ id, label }>', description: 'Available items.' },
      { name: 'right', type: 'Array<{ id, label }>', description: 'Selected items.' },
      { name: 'leftTitle', type: 'string', defaultValue: "'Available'", description: 'Heading of the left list.' },
      { name: 'rightTitle', type: 'string', defaultValue: "'Selected'", description: 'Heading of the right list.' },
      { name: 'onChange', type: '(next) => void', description: 'Called with the next left/right lists.' },
    ],
  },
  {
    id: 'date-picker',
    title: 'Date picker',
    group: 'Inputs',
    summary: 'Date field with a calendar popover. Dates are ISO strings.',
    importPath: '@tiag0ss/tsui',
    importNames: ['DatePicker'],
    usage: `const [date, setDate] = useState('2026-12-19');\n<DatePicker value={date} onChange={setDate} />`,
    props: [
      { name: 'value', type: 'string', description: 'ISO date, for example 2026-12-19.' },
      { name: 'onChange', type: '(value: string) => void', description: 'Called with the next ISO date.' },
      { name: 'min', type: 'string', description: 'Earliest selectable date.' },
      { name: 'max', type: 'string', description: 'Latest selectable date.' },
      { name: 'placeholder', type: 'string', defaultValue: "'Select date'", description: 'Empty field hint.' },
    ],
    notes: ['Calendar, Date field, Date time picker, Date range picker, Time clock, and Digital clock each have their own page.'],
  },
  {
    id: 'inline-fields',
    title: 'Inline fields',
    group: 'Inputs',
    summary: 'Compact text and date fields for inline editing.',
    importPath: '@tiag0ss/tsui',
    importNames: ['InlineTextField', 'InlineDateField'],
    usage: `const [name, setName] = useState('Ada Lovelace');
const [due, setDue] = useState('2026-12-22');
<InlineTextField value={name} onChange={(event) => setName(event.target.value)} />
<InlineDateField value={due} onChange={(event) => setDue(event.target.value)} />`,
    props: [
      { name: 'value', type: 'string', description: 'Current value.' },
      { name: 'onChange', type: 'ChangeEvent handler', description: 'Native change handler.' },
    ],
  },

  {
    id: 'data-display',
    title: 'Data display',
    group: 'Data display',
    index: true,
    summary: 'Components that present records, hierarchy, media, status, and charts.',
  },
  {
    id: 'typography',
    title: 'Typography',
    group: 'Data display',
    summary: 'Type scale for headings, body, caption, and overline.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Typography'],
    usage: `<Typography variant="h2">Heading</Typography>
<Typography>Body copy for documentation and product screens.</Typography>
<Typography variant="caption">Caption</Typography>
<Typography variant="overline">Overline</Typography>`,
    props: [
      { name: 'variant', type: "'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'caption' | 'overline'", defaultValue: "'body'", description: 'Type style.' },
    ],
  },
  {
    id: 'badge',
    title: 'Badge',
    group: 'Data display',
    summary: 'Small status label.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Badge'],
    usage: `<Badge>Default</Badge>
<Badge color="#0d9488">Accent</Badge>`,
    props: [
      { name: 'color', type: 'string', description: 'Optional badge color.' },
      { name: 'children', type: 'ReactNode', description: 'Badge text.' },
    ],
    notes: ['Count badge and Segmented tag badge have their own pages.'],
  },
  {
    id: 'avatar',
    title: 'Avatar',
    group: 'Data display',
    summary: 'Initials avatar, with an optional image.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Avatar'],
    usage: `<Avatar name="Ada Lovelace" />
<Avatar name="Grace Hopper" size="lg" />`,
    props: [
      { name: 'name', type: 'string', description: 'Display name used for initials.' },
      { name: 'src', type: 'string', description: 'Optional image URL.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", description: 'Avatar size.' },
    ],
    notes: ['User avatar, Avatar badge, and Avatar group have their own pages.'],
  },
  {
    id: 'list',
    title: 'List',
    group: 'Data display',
    summary: 'Vertical list with static items and selectable buttons.',
    importPath: '@tiag0ss/tsui',
    importNames: ['List', 'ListItem', 'ListItemButton'],
    usage: `<List>
  <ListItem secondary="Owner" leading={<Avatar name="Ada Lovelace" size="sm" />}>
    Ada Lovelace
  </ListItem>
  <ListItemButton selected>Assigned to me</ListItemButton>
  <ListItemButton>Unassigned</ListItemButton>
</List>`,
    props: [
      { name: 'secondary', type: 'ReactNode', description: 'Supporting text on ListItem.' },
      { name: 'leading', type: 'ReactNode', description: 'Leading content such as an avatar.' },
      { name: 'selected', type: 'boolean', description: 'Selected ListItemButton state.' },
    ],
  },
  {
    id: 'table',
    title: 'Table',
    group: 'Data display',
    summary: 'Sortable table with selection, growing, virtualization, and optional cell editing.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Table'],
    usage: `<Table
  selectable
  growing
  growStep={4}
  columns={[
    { id: 'name', header: 'Name', accessor: (row) => row.name, sortValue: (row) => row.name, editable: true },
    { id: 'role', header: 'Role', accessor: (row) => row.role, sortValue: (row) => row.role },
    { id: 'score', header: 'Score', accessor: (row) => row.score, sortValue: (row) => row.score, align: 'right', editable: true },
  ]}
  rows={[
    { id: '1', name: 'Ada Lovelace', role: 'Editor', score: 96 },
    { id: '2', name: 'Grace Hopper', role: 'Admin', score: 91 },
    { id: '3', name: 'Alan Turing', role: 'Viewer', score: 88 },
    { id: '4', name: 'Katherine Johnson', role: 'Editor', score: 94 },
    { id: '5', name: 'Margaret Hamilton', role: 'Admin', score: 97 },
    { id: '6', name: 'Radia Perlman', role: 'Editor', score: 90 },
    { id: '7', name: 'Barbara Liskov', role: 'Viewer', score: 86 },
    { id: '8', name: 'Donald Knuth', role: 'Admin', score: 99 },
  ]}
/>`,
    props: [
      { name: 'columns', type: 'TableColumn<T>[]', description: 'Column id, header, accessor, optional sortValue and editable.' },
      { name: 'rows', type: 'T[]', description: 'Row data. Each row needs id.' },
      { name: 'selectable', type: 'boolean', description: 'Shows selection checkboxes.' },
      { name: 'selectedIds', type: 'string[]', description: 'Controlled selection. Omit for internal state.' },
      { name: 'onSelectedIdsChange', type: '(ids: string[]) => void', description: 'Selection change callback.' },
      { name: 'onRowClick', type: '(row: T) => void', description: 'Row click handler.' },
      { name: 'growing', type: 'boolean', description: 'Shows a More button that reveals extra rows.' },
      { name: 'virtualize', type: 'boolean', description: 'Renders only the visible window of rows.' },
      { name: 'pin', type: "'left' | 'right'", description: 'On a column, keeps it visible while scrolling horizontally.' },
    ],
  },
  {
    id: 'data-grid',
    title: 'Data grid',
    group: 'Data display',
    summary: 'Table with search, selection, pagination, grouping, column toggle, pinning, tree rows, aggregation, editing, resize, reorder, export, and optional virtualization.',
    importPath: '@tiag0ss/tsui',
    importNames: ['DataGrid'],
    usage: `<DataGrid
  columns={[
    { id: 'name', header: 'Name', accessor: (row) => row.name, editable: true, pin: 'left', width: '12rem', sortValue: (row) => row.name },
    { id: 'role', header: 'Role', accessor: (row) => row.role, sortValue: (row) => row.role },
    { id: 'score', header: 'Score', accessor: (row) => row.score, align: 'right', editable: true, sortValue: (row) => row.score },
  ]}
  rows={[
    { id: '1', name: 'Ada Lovelace', role: 'Editor', score: 96 },
    { id: '2', name: 'Grace Hopper', role: 'Admin', score: 91 },
    { id: '3', name: 'Alan Turing', role: 'Viewer', score: 88 },
    { id: '4', name: 'Katherine Johnson', role: 'Editor', score: 94 },
    { id: '5', name: 'Margaret Hamilton', role: 'Admin', score: 97 },
    { id: '6', name: 'Radia Perlman', role: 'Editor', score: 90 },
    { id: '7', name: 'Barbara Liskov', role: 'Viewer', score: 86 },
    { id: '8', name: 'Donald Knuth', role: 'Admin', score: 99 },
  ]}
  getSearchText={(row) => \`\${row.name} \${row.role}\`}
  groupBy={(row) => row.role}
  aggregations={{ score: 'avg' }}
  onRowsChange={setPeople}
/>
<DataGrid
  columns={[
    { id: 'name', header: 'Name', accessor: (row) => row.name, pin: 'left', width: '14rem', editable: true },
    { id: 'role', header: 'Role', accessor: (row) => row.role },
    { id: 'score', header: 'Score', accessor: (row) => row.score, align: 'right', sortValue: (row) => row.score },
  ]}
  rows={[
    {
      id: 'eng',
      name: 'Engineering',
      role: 'Team',
      score: 92,
      children: [
        { id: 'ada', name: 'Ada Lovelace', role: 'Editor', score: 96 },
        { id: 'alan', name: 'Alan Turing', role: 'Viewer', score: 88 },
      ],
    },
    {
      id: 'ops',
      name: 'Operations',
      role: 'Team',
      score: 90,
      children: [{ id: 'grace', name: 'Grace Hopper', role: 'Admin', score: 91 }],
    },
  ]}
  getChildren={(row) => row.children}
  defaultExpandedIds={['eng']}
  getSearchText={(row) => \`\${row.name} \${row.role}\`}
  aggregations={{ score: 'sum' }}
  onRowsChange={setTeams}
/>`,
    props: [
      { name: 'columns', type: 'TableColumn<T>[]', description: 'Table columns. Mark editable columns for double-click editing. pin sticks a column left or right.' },
      { name: 'rows', type: 'T[]', description: 'Full data set.' },
      { name: 'pageSize', type: 'number', defaultValue: '8', description: 'Rows per page.' },
      { name: 'getSearchText', type: '(row: T) => string', description: 'Search haystack for a row.' },
      { name: 'groupBy', type: '(row: T) => string', description: 'Groups rows under a shared label.' },
      { name: 'getChildren', type: '(row: T) => T[] | undefined', description: 'Turns the grid into tree data. Grouping is ignored while this is set.' },
      { name: 'aggregations', type: "Partial<Record<string, 'sum' | 'avg' | 'min' | 'max' | 'count'>>", description: 'Footer totals for numeric columns.' },
      { name: 'defaultExpandedIds', type: 'string[]', description: 'Tree rows expanded on first render.' },
      { name: 'onRowsChange', type: '(rows: T[]) => void', description: 'Called after an inline cell edit.' },
      { name: 'virtualize', type: 'boolean', description: 'Shows all filtered rows in a virtualized viewport.' },
      { name: 'exportable', type: 'boolean', defaultValue: 'true', description: 'Shows Export and downloads the filtered rows as CSV.' },
    ],
    notes: ['Drag a column edge to resize. Use Left and Right in the Columns menu to reorder.'],
  },
  {
    id: 'tree-view',
    title: 'Tree view',
    group: 'Data display',
    summary: 'Expandable hierarchy with folders, files, and selection.',
    importPath: '@tiag0ss/tsui',
    importNames: ['TreeView'],
    usage: `<TreeView
  selectedId={selectedId}
  onSelect={setSelectedId}
  defaultExpandedIds={['docs', 'api']}
  nodes={[
    { id: 'docs', label: 'Docs', children: [{ id: 'readme', label: 'README' }, { id: 'api', label: 'API', children: [{ id: 'table', label: 'Table' }] }] },
    { id: 'src', label: 'src', children: [{ id: 'index', label: 'index.ts' }] },
  ]}
/>`,
    props: [
      { name: 'nodes', type: 'TreeNode[]', description: 'Nodes with id, label, optional icon, and children.' },
      { name: 'defaultExpandedIds', type: 'string[]', description: 'Initially expanded nodes.' },
      { name: 'selectedId', type: 'string', description: 'Currently selected node.' },
      { name: 'onSelect', type: '(id: string) => void', description: 'Called when a node label is clicked.' },
    ],
  },
  {
    id: 'accordion',
    title: 'Accordion',
    group: 'Data display',
    summary: 'Stacked disclosure panels.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Accordion'],
    usage: `<Accordion
  items={[
    { id: '1', title: 'Tokens', content: 'Palettes, radii, and control height.' },
    { id: '2', title: 'Overlays', content: 'Modal, drawer, popover, and menus.' },
  ]}
/>`,
    props: [
      { name: 'items', type: 'AccordionItem[]', description: 'Panels with id, title, and content.' },
    ],
  },
  {
    id: 'image-list',
    title: 'Image list',
    group: 'Data display',
    summary: 'Responsive image grid with optional titles.',
    importPath: '@tiag0ss/tsui',
    importNames: ['ImageList'],
    usage: `<ImageList
  items={[
    { id: '1', src: 'https://picsum.photos/id/1015/400/240', alt: 'River', title: 'River' },
    { id: '2', src: 'https://picsum.photos/id/1016/400/240', alt: 'Canyon', title: 'Canyon' },
    { id: '3', src: 'https://picsum.photos/id/1025/400/240', alt: 'Dog', title: 'Dog' },
  ]}
/>`,
    props: [
      { name: 'items', type: 'ImageListItem[]', description: 'Images with id, src, alt, and optional title.' },
    ],
  },

  {
    id: 'feedback',
    title: 'Feedback',
    group: 'Feedback',
    index: true,
    summary: 'Status, loading, empty, and notification surfaces.',
  },
  {
    id: 'banner',
    title: 'Banner',
    group: 'Feedback',
    summary: 'Inline status message.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Banner'],
    usage: `<Banner tone="info">Informational banner</Banner>
<Banner tone="success">Build succeeded.</Banner>
<Banner tone="warn">Dark palette still needs a visual pass.</Banner>
<Banner tone="error">Upload callback is missing in this host.</Banner>`,
    props: [
      { name: 'tone', type: "'info' | 'success' | 'warn' | 'error'", defaultValue: "'info'", description: 'Status tone.' },
    ],
  },
  {
    id: 'toast',
    title: 'Toast',
    group: 'Feedback',
    summary: 'Transient notification. Wrap the app in ToastProvider and call useToast().',
    importPath: '@tiag0ss/tsui',
    importNames: ['ToastProvider', 'useToast'],
    usage: `const { showToast } = useToast();
<Button onClick={() => showToast({ title: 'Saved', message: 'Profile updated.', tone: 'success' })}>Success toast</Button>
<Button variant="danger" onClick={() => showToast({ message: 'Could not reach the server.', tone: 'error' })}>Error toast</Button>`,
    props: [
      { name: 'message', type: 'string', description: 'Toast body.' },
      { name: 'title', type: 'string', description: 'Optional heading.' },
      { name: 'tone', type: "'info' | 'success' | 'error'", defaultValue: "'info'", description: 'Toast tone. Errors stay longer.' },
    ],
  },
  {
    id: 'tooltip',
    title: 'Tooltip',
    group: 'Feedback',
    summary: 'Hint rendered in a portal, with placement and delay.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Tooltip'],
    usage: `<Tooltip label="Copy public URL"><Button variant="secondary">Hover me</Button></Tooltip>
<Tooltip label="Opens below" placement="bottom"><Button variant="ghost">Bottom</Button></Tooltip>`,
    props: [
      { name: 'label', type: 'string', description: 'Hint text.' },
      { name: 'placement', type: "'top' | 'bottom' | 'left' | 'right'", defaultValue: "'top'", description: 'Preferred side of the anchor.' },
      { name: 'delay', type: 'number', defaultValue: '200', description: 'Milliseconds before the hint appears.' },
    ],
  },
  {
    id: 'spinner',
    title: 'Spinner',
    group: 'Feedback',
    summary: 'Indeterminate loading indicator.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Spinner'],
    usage: `<Spinner />`,
    props: [{ name: 'label', type: 'string', defaultValue: "'Loading'", description: 'Accessible label.' }],
  },
  {
    id: 'progress',
    title: 'Progress',
    group: 'Feedback',
    summary: 'Linear progress. Omit value for an indeterminate bar.',
    importPath: '@tiag0ss/tsui',
    importNames: ['LinearProgress'],
    usage: `<LinearProgress />
<LinearProgress value={64} />`,
    props: [{ name: 'value', type: 'number', description: 'Percentage from 0 to 100. Omit for indeterminate.' }],
  },
  {
    id: 'skeleton',
    title: 'Skeleton',
    group: 'Feedback',
    summary: 'Placeholder shapes while content loads.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Skeleton'],
    usage: `<Skeleton variant="circular" width={40} height={40} />
<Skeleton variant="text" width="40%" />
<Skeleton variant="rect" width={120} height={48} />`,
    props: [
      { name: 'variant', type: "'text' | 'circular' | 'rect'", description: 'Placeholder shape.' },
      { name: 'width', type: 'number | string', description: 'Width.' },
      { name: 'height', type: 'number | string', description: 'Height.' },
    ],
    notes: ['Page loading skeleton has its own page.'],
  },
  {
    id: 'empty-state',
    title: 'Empty state',
    group: 'Feedback',
    summary: 'Placeholder for empty collections, with optional primary action.',
    importPath: '@tiag0ss/tsui',
    importNames: ['EmptyState'],
    usage: `<EmptyState
  title="No archived boards"
  message="Archived Kanban boards will show up here."
  primaryAction={{ label: 'Create board', onClick: createBoard }}
/>`,
    props: [
      { name: 'title', type: 'string', description: 'Heading.' },
      { name: 'message', type: 'string', description: 'Supporting copy.' },
      { name: 'primaryAction', type: '{ label, onClick }', description: 'Optional call to action.' },
    ],
  },

  {
    id: 'navigation',
    title: 'Navigation',
    group: 'Navigation',
    index: true,
    summary: 'Wayfinding components for pages, steps, and menus.',
  },
  {
    id: 'sidebar',
    title: 'Sidebar',
    group: 'Navigation',
    summary: 'App rail with pin, hover expand, nested items, and section labels.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Sidebar', 'TextBox', 'UserAvatar'],
    usage: `<Sidebar
  brand="TSUI"
  persistKey="tsui.sidebar.pinned"
  defaultGroupsOpen={Boolean(query)}
  items={menu}
  header={
    <>
      <strong>TSUI</strong>
      <span>Docs</span>
    </>
  }
  toolbar={
    <TextBox
      type="search"
      placeholder="Search components"
      value={query}
      onChange={(event) => setQuery(event.target.value)}
    />
  }
  footer={
    <>
      <UserAvatar userId="tiago" name="Tiago" size="sm" />
      <span>Playground user</span>
    </>
  }
/>`,
    props: [
      { name: 'items', type: 'SidebarItem[]', description: 'Items with id, label, icon, section, children, and onClick.' },
      { name: 'toolbar', type: 'ReactNode', description: 'Content between the header and the item list, such as a search field. Hidden while the rail is collapsed.' },
      { name: 'persistKey', type: 'string | false', description: 'localStorage key for the pin state.' },
      { name: 'pinned', type: 'boolean', description: 'Controlled pin state.' },
      { name: 'defaultGroupsOpen', type: 'boolean', defaultValue: 'true', description: 'Whether nested groups start expanded. Active groups stay open.' },
    ],
    notes: [
      'Collapsed width is a rail. Hover expands as an overlay. Pin reserves layout width.',
      'The docs menu starts groups collapsed and opens the active type automatically.',
    ],
  },
  {
    id: 'app-bar',
    title: 'App bar',
    group: 'Navigation',
    summary: 'Top bar with title and trailing actions.',
    importPath: '@tiag0ss/tsui',
    importNames: ['AppBar'],
    usage: `<AppBar title="Workspace" trailing={<Button size="sm">Share</Button>} position="static" />`,
    props: [
      { name: 'title', type: 'ReactNode', description: 'Bar title.' },
      { name: 'trailing', type: 'ReactNode', description: 'Right-side actions.' },
      { name: 'position', type: "'static' | 'sticky' | 'fixed'", defaultValue: "'sticky'", description: 'Positioning.' },
    ],
  },
  {
    id: 'breadcrumbs',
    title: 'Breadcrumbs',
    group: 'Navigation',
    summary: 'Path trail for hierarchical pages.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Breadcrumbs'],
    usage: `<Breadcrumbs
  items={[
    { id: 'lib', label: 'Library', onClick: openLibrary },
    { id: 'docs', label: 'Docs' },
  ]}
/>`,
    props: [{ name: 'items', type: 'BreadcrumbItem[]', description: 'Trail items with id, label, and optional onClick.' }],
  },
  {
    id: 'pagination',
    title: 'Pagination',
    group: 'Navigation',
    summary: 'Page controls for paged collections.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Pagination'],
    usage: `<Pagination page={page} count={4} onChange={setPage} />`,
    props: [
      { name: 'page', type: 'number', description: 'Current page, 1-based.' },
      { name: 'count', type: 'number', description: 'Total pages.' },
      { name: 'onChange', type: '(page: number) => void', description: 'Called with the next page.' },
    ],
  },
  {
    id: 'stepper',
    title: 'Stepper',
    group: 'Navigation',
    summary: 'Progress indicator for multi-step flows. Wizard uses this for the step header.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Stepper'],
    usage: `<Stepper
  activeStep={step}
  onStepClick={setStep}
  steps={[
    { id: 'a', label: 'Details' },
    { id: 'b', label: 'Review' },
    { id: 'c', label: 'Publish', optional: 'Optional' },
  ]}
/>`,
    props: [
      { name: 'activeStep', type: 'number', description: 'Current step index.' },
      { name: 'steps', type: 'StepperStep[]', description: 'Steps with id, label, and optional caption.' },
      { name: 'onStepClick', type: '(index: number) => void', description: 'Makes steps clickable.' },
      { name: 'orientation', type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'", description: 'Layout direction.' },
      { name: 'linear', type: 'boolean', defaultValue: 'false', description: 'When true, upcoming steps cannot be selected.' },
    ],
  },
  {
    id: 'tabs',
    title: 'Tabs',
    group: 'Navigation',
    summary: 'Tab list with matching TabPanel content.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Tabs', 'TabPanel'],
    usage: `<Tabs
  value={tab}
  onChange={setTab}
  tabs={[
    { id: 'one', label: 'Overview' },
    { id: 'two', label: 'Activity' },
  ]}
/>
<TabPanel value="one" active={tab}>Overview panel</TabPanel>
<TabPanel value="two" active={tab}>Activity panel</TabPanel>`,
    props: [
      { name: 'value', type: 'string', description: 'Active tab id.' },
      { name: 'tabs', type: 'Array<{ id, label }>', description: 'Tab definitions.' },
      { name: 'onChange', type: '(id: string) => void', description: 'Called with the next tab id.' },
    ],
    notes: ['Page tabs has its own page.'],
  },
  {
    id: 'bottom-navigation',
    title: 'Bottom navigation',
    group: 'Navigation',
    summary: 'Compact destination bar, typically for narrow layouts.',
    importPath: '@tiag0ss/tsui',
    importNames: ['BottomNavigation'],
    usage: `<BottomNavigation
  value={value}
  onChange={setValue}
  items={[
    { id: 'home', label: 'Home' },
    { id: 'search', label: 'Search' },
    { id: 'me', label: 'Profile' },
  ]}
/>`,
    props: [
      { name: 'value', type: 'string', description: 'Active item id.' },
      { name: 'items', type: 'BottomNavItem[]', description: 'Destinations.' },
      { name: 'onChange', type: '(id: string) => void', description: 'Called with the next id.' },
    ],
  },
  {
    id: 'menubar',
    title: 'Menubar',
    group: 'Navigation',
    summary: 'Desktop-style menu bar with nested commands.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Menubar'],
    usage: `<Menubar
  menus={[
    { id: 'file', label: 'File', items: [{ id: 'new', label: 'New' }, { id: 'save', label: 'Save' }] },
    { id: 'edit', label: 'Edit', items: [{ id: 'undo', label: 'Undo' }] },
  ]}
/>`,
    props: [{ name: 'menus', type: 'MenubarMenu[]', description: 'Top-level menus and their items.' }],
  },
  {
    id: 'dropdown',
    title: 'Dropdown menu',
    group: 'Navigation',
    summary: 'Button that opens a list of actions. Items can nest, disable, or act as separators. ContextMenu opens on right click.',
    importPath: '@tiag0ss/tsui',
    importNames: ['DropdownMenu'],
    usage: `<DropdownMenu
  label="More actions"
  items={[
    { id: 'dup', label: 'Duplicate', onClick: duplicate },
    {
      id: 'move',
      label: 'Move to',
      children: [
        { id: 'inbox', label: 'Inbox', onClick: moveToInbox },
        { id: 'later', label: 'Later', onClick: moveToLater },
      ],
    },
    { id: 'sep', label: '', separator: true },
    { id: 'archive', label: 'Archive', onClick: archive },
  ]}
/>`,
    props: [
      { name: 'label', type: 'string', description: 'Trigger label.' },
      { name: 'items', type: 'DropdownItem[]', description: 'Menu actions, nested children, separators, and disabled items.' },
    ],
  },
  {
    id: 'link',
    title: 'Link',
    group: 'Navigation',
    summary: 'Themed anchor.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Link'],
    usage: `<Link href="https://example.com">Example link</Link>`,
    props: [{ name: 'href', type: 'string', description: 'Destination URL.' }],
  },

  {
    id: 'layout',
    title: 'Layout',
    group: 'Layout',
    index: true,
    summary: 'Primitives for stacking, grids, surfaces, and page chrome.',
  },
  {
    id: 'card',
    title: 'Card',
    group: 'Layout',
    summary: 'Bordered surface for grouped content.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Card', 'Typography'],
    usage: `<Card>
  <Typography variant="h4">Profile</Typography>
  <p>Cards group related content on a bordered surface.</p>
</Card>`,
    props: [{ name: 'className', type: 'string', description: 'Extra class names.' }],
  },
  {
    id: 'layout-primitives',
    title: 'Layout primitives',
    group: 'Layout',
    hidden: true,
    summary: 'Box, Stack, Container, Grid, GridItem, Masonry, Paper, and Divider.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Box', 'Stack', 'Container', 'Grid', 'GridItem', 'Masonry', 'Paper', 'Divider'],
    usage: `<Stack gap={3}>
  <Grid columns={3} gap={3}>
    <GridItem span={2}>
      <Paper>Grid span 2</Paper>
    </GridItem>
    <GridItem span={1}>
      <Paper elevation={2}>Paper</Paper>
    </GridItem>
  </Grid>
  <Divider />
  <Masonry columns={3}>
    <Card>Short</Card>
    <Card>Taller masonry block with extra copy so the columns stagger.</Card>
    <Card>Another card</Card>
  </Masonry>
</Stack>`,
    props: [
      { name: 'gap', type: 'number | string', description: 'Stack spacing. Numbers map to 0.25rem steps.' },
      { name: 'columns', type: 'number', description: 'Grid or Masonry column count.' },
      { name: 'span', type: 'number', description: 'GridItem column span.' },
      { name: 'elevation', type: '0 | 1 | 2 | 3', description: 'Paper shadow level.' },
    ],
  },
  {
    id: 'page-chrome',
    title: 'Page chrome',
    group: 'Layout',
    hidden: true,
    summary: 'Sticky page actions, collapsible filters, and a loading skeleton for page shells.',
    importPath: '@tiag0ss/tsui',
    importNames: ['PageStickyChrome', 'PageStickyActions', 'CollapsibleFilterPanel', 'PageLoadingSkeleton'],
    usage: `<CollapsibleFilterPanel title="Saved filters" activeCount={1} defaultOpen>
  <Checkbox label="Assigned to me" defaultChecked />
</CollapsibleFilterPanel>
<PageStickyChrome>
  <strong>Order 1842</strong>
</PageStickyChrome>
{Array.from({ length: 8 }, (_, index) => (
  <p key={index}>Line {index + 1}. Scroll to keep the sticky chrome and actions in view.</p>
))}
<PageStickyActions>
  <Button size="sm">Publish</Button>
  <Button size="sm" variant="ghost">Discard</Button>
</PageStickyActions>`,
    props: [
      { name: 'title', type: 'string', description: 'Filter panel title.' },
      { name: 'activeCount', type: 'number', description: 'Badge count of active filters.' },
    ],
  },
  {
    id: 'auth-shell',
    title: 'Auth shell',
    group: 'Layout',
    summary: 'Centered sign-in layout with brand, title, and form slot. The page owns the sign-in flow.',
    importPath: '@tiag0ss/tsui',
    importNames: ['AuthShell'],
    usage: `const [step, setStep] = useState('email');
const [email, setEmail] = useState('ada@example.com');
const [password, setPassword] = useState('');
<AuthShell
  title={step === 'done' ? 'Welcome back' : step === 'password' ? 'Enter password' : 'Sign in'}
  description={step === 'done' ? \`Signed in as \${email}.\` : step === 'password' ? \`Continue as \${email}.\` : 'Use your workspace account.'}
  footer={step === 'done' ? undefined : 'Need an invite? Ask an admin.'}
>
  {step === 'email' ? (
    <form onSubmit={continueWithEmail}>
      <Field label="Email" htmlFor="auth-email" error={error || undefined}>
        <TextBox id="auth-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
      </Field>
      <Button type="submit">Continue</Button>
    </form>
  ) : null}
  {step === 'password' ? (
    <form onSubmit={signIn}>
      <Field label="Password" htmlFor="auth-password" error={error || undefined} hint="Any password works in this demo.">
        <PasswordInput id="auth-password" value={password} onChange={(event) => setPassword(event.target.value)} />
      </Field>
      <Button type="submit" loading={loading}>Sign in</Button>
      <Button type="button" variant="ghost" onClick={useDifferentEmail}>Use a different email</Button>
    </form>
  ) : null}
  {step === 'done' ? (
    <>
      <Banner tone="success">You are signed in.</Banner>
      <Button variant="secondary" onClick={startOver}>Start over</Button>
    </>
  ) : null}
</AuthShell>`,
    props: [
      { name: 'title', type: 'string', description: 'Form heading.' },
      { name: 'description', type: 'string', description: 'Supporting copy.' },
      { name: 'brand', type: 'string', defaultValue: "'TSUI'", description: 'Brand name when no logo is set.' },
      { name: 'children', type: 'ReactNode', description: 'Form or confirmation content for the current step.' },
    ],
    notes: [
      'AuthShell only provides the centered layout. Continue, Sign in, validation, and step changes belong to the page.',
      'In this example: Continue asks for a password, Sign in confirms, Start over returns to email.',
    ],
  },

  {
    id: 'overlays',
    title: 'Overlays',
    group: 'Overlays',
    index: true,
    summary: 'Modal dialogs, drawers, popovers, and lightboxes. These surfaces portal to the document body.',
  },
  {
    id: 'modal',
    title: 'Modal',
    group: 'Overlays',
    summary: 'Dialog with title, body, footer, and Escape-to-close.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Modal'],
    usage: `<Button onClick={() => setOpen(true)}>Open modal</Button>
<Modal
  open={open}
  title="Invite teammate"
  onClose={close}
  footer={
    <>
      <Button variant="ghost" onClick={close}>Cancel</Button>
      <Button onClick={sendInvite}>Send invite</Button>
    </>
  }
>
  <Field label="Email" htmlFor="invite-email">
    <TextBox id="invite-email" type="email" placeholder="teammate@example.com" />
  </Field>
</Modal>`,
    props: [
      { name: 'open', type: 'boolean', description: 'Visibility.' },
      { name: 'title', type: 'ReactNode', description: 'Dialog title.' },
      { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", defaultValue: "'md'", description: 'Dialog width.' },
      { name: 'footer', type: 'ReactNode', description: 'Action row.' },
      { name: 'onClose', type: '() => void', description: 'Called on close button, backdrop, or Escape.' },
    ],
  },
  {
    id: 'confirm-modal',
    title: 'Confirm modal',
    group: 'Overlays',
    summary: 'Confirmation or alert dialog with optional danger styling.',
    importPath: '@tiag0ss/tsui',
    importNames: ['ConfirmModal'],
    usage: `<Button variant="danger" onClick={() => setConfirmOpen(true)}>Confirm delete</Button>
<Button variant="secondary" onClick={() => setAlertOpen(true)}>Show alert</Button>
<ConfirmModal
  open={confirmOpen}
  title="Delete board?"
  message="Cards stay in the archive for 30 days."
  danger
  onCancel={close}
  onConfirm={remove}
/>
<ConfirmModal open={alertOpen} mode="alert" title="Export ready" message="The CSV is available in Downloads." onCancel={closeAlert} />`,
    props: [
      { name: 'mode', type: "'confirm' | 'alert'", defaultValue: "'confirm'", description: 'Alert hides Cancel.' },
      { name: 'danger', type: 'boolean', description: 'Danger confirm button.' },
      { name: 'message', type: 'ReactNode', description: 'Body copy.' },
    ],
  },
  {
    id: 'prompt-modal',
    title: 'Prompt modal',
    group: 'Overlays',
    summary: 'Dialog that asks for a single text value.',
    importPath: '@tiag0ss/tsui',
    importNames: ['PromptModal'],
    usage: `<Button onClick={() => setOpen(true)}>Rename view</Button>
<PromptModal
  open={open}
  title="Rename view"
  label="Name"
  initialValue="Release checklist"
  onCancel={close}
  onConfirm={save}
/>`,
    props: [
      { name: 'label', type: 'string', description: 'Field label.' },
      { name: 'initialValue', type: 'string', description: 'Starting value.' },
      { name: 'onConfirm', type: '(value: string) => void', description: 'Called with the submitted text.' },
    ],
  },
  {
    id: 'whats-new',
    title: "What's new",
    group: 'Overlays',
    summary: 'Release notes dialog.',
    importPath: '@tiag0ss/tsui',
    importNames: ['WhatsNewModal'],
    usage: `<Button onClick={() => setOpen(true)}>What's new</Button>
<WhatsNewModal
  open={open}
  mode="full"
  currentVersion="0.1.0"
  onClose={close}
  entries={[
    {
      version: '0.1.0',
      date: '2026-12-19',
      title: 'First release',
      items: ['Themes and forms', 'Markdown editor', 'Kanban, Gantt, and Timeline'],
    },
  ]}
/>`,
    props: [
      { name: 'entries', type: 'WhatsNewEntry[]', description: 'Version, date, title, and items.' },
      { name: 'currentVersion', type: 'string', description: 'Highlighted version.' },
    ],
  },
  {
    id: 'drawer',
    title: 'Drawer',
    group: 'Overlays',
    summary: 'Side panel for filters, settings, or secondary flows.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Drawer'],
    usage: `<Button onClick={() => setOpen(true)}>Open drawer</Button>
<Drawer open={open} title="Filters" onClose={close}>
  <CheckboxGroup>
    <Checkbox label="Only my items" defaultChecked />
    <Checkbox label="Hide completed" />
  </CheckboxGroup>
  <Button onClick={close}>Apply</Button>
</Drawer>`,
    props: [
      { name: 'side', type: "'left' | 'right'", defaultValue: "'right'", description: 'Edge the drawer opens from.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Drawer width.' },
      { name: 'onClose', type: '() => void', description: 'Called on close or Escape.' },
    ],
  },
  {
    id: 'popover',
    title: 'Popover',
    group: 'Overlays',
    summary: 'Anchored floating panel.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Popover'],
    usage: `<Popover anchor={<Button variant="secondary">Popover</Button>}>Filter options go here.</Popover>`,
    props: [
      { name: 'anchor', type: 'ReactNode', description: 'Trigger element.' },
      { name: 'open', type: 'boolean', description: 'Optional controlled visibility.' },
      { name: 'onClose', type: '() => void', description: 'Called when the popover should close.' },
    ],
  },
  {
    id: 'lightbox',
    title: 'Lightbox',
    group: 'Overlays',
    summary: 'Full-screen image preview.',
    importPath: '@tiag0ss/tsui',
    importNames: ['ImageLightbox'],
    usage: `<Button onClick={() => setSrc('https://picsum.photos/id/1015/1200/800')}>Open image</Button>
<ImageLightbox src={src} alt="River" onClose={() => setSrc(null)} />`,
    props: [
      { name: 'src', type: 'string | null', description: 'Image URL. Null keeps the lightbox closed.' },
      { name: 'onClose', type: '() => void', description: 'Called on close or Escape.' },
    ],
    notes: ['Mermaid lightbox has its own page.'],
  },

  {
    id: 'utilities',
    title: 'Utilities',
    group: 'Utilities',
    index: true,
    summary: 'Low-level helpers used by overlays and responsive layouts.',
  },
  {
    id: 'portal',
    title: 'Portal',
    group: 'Utilities',
    summary: 'Renders children into document.body, or another container.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Portal'],
    usage: `<p>The paragraph below is rendered with Portal into this box.</p>
<div ref={setHost} />
{host ? (
  <Portal container={host}>
    <Banner tone="success">Mounted by Portal in this container.</Banner>
  </Portal>
) : null}`,
    props: [{ name: 'container', type: 'Element', description: 'Optional mount node. Defaults to document.body.' }],
  },
  {
    id: 'click-away',
    title: 'Click away',
    group: 'Utilities',
    summary: 'Calls a handler when the user clicks outside the wrapped content.',
    importPath: '@tiag0ss/tsui',
    importNames: ['ClickAwayListener'],
    usage: `<ClickAwayListener onClickAway={() => setOpen(false)}>
  <Button variant="secondary" onClick={() => setOpen(true)}>Open panel</Button>
  {open ? <Card>Click outside this panel to close it.</Card> : null}
</ClickAwayListener>`,
    props: [{ name: 'onClickAway', type: '() => void', description: 'Outside click handler.' }],
  },
  {
    id: 'backdrop',
    title: 'Backdrop',
    group: 'Utilities',
    summary: 'Full-screen dimmed layer behind overlays.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Backdrop'],
    usage: `<Button onClick={() => setOpen(true)}>Show backdrop</Button>
<Backdrop open={open} onClick={() => setOpen(false)} />`,
    props: [
      { name: 'open', type: 'boolean', description: 'Visibility.' },
      { name: 'invisible', type: 'boolean', description: 'Keeps the hit area without dimming.' },
    ],
  },
  {
    id: 'media-query',
    title: 'Media query',
    group: 'Utilities',
    summary: 'Hook that tracks a CSS media query.',
    importPath: '@tiag0ss/tsui',
    importNames: ['useMediaQuery'],
    usage: `const compact = useMediaQuery('(max-width: 960px)');
<Banner>{compact ? 'Viewport is compact.' : 'Viewport is wide.'}</Banner>`,
    props: [{ name: 'query', type: 'string', description: 'Media query string.' }],
  },
  {
    id: 'no-ssr',
    title: 'No SSR',
    group: 'Utilities',
    summary: 'Renders children only after mount, with an optional fallback.',
    importPath: '@tiag0ss/tsui',
    importNames: ['NoSsr'],
    usage: `<NoSsr fallback={<Spinner />}>
  <Banner tone="success">Mounted in the browser.</Banner>
</NoSsr>`,
    props: [{ name: 'fallback', type: 'ReactNode', description: 'Shown during SSR or before mount.' }],
  },
  {
    id: 'scroll-top',
    title: 'Scroll to top',
    group: 'Utilities',
    summary: 'Button that appears after the window scrolls past a threshold.',
    importPath: '@tiag0ss/tsui',
    importNames: ['ScrollToTopButton'],
    usage: `<ScrollToTopButton threshold={320} />`,
    props: [{ name: 'threshold', type: 'number', defaultValue: '320', description: 'Scroll distance before the button appears.' }],
    notes: ['This control listens to window scroll.'],
  },

  {
    id: 'markdown',
    title: 'Markdown',
    group: 'Content',
    summary: 'Editor and preview with GFM, frontmatter, callouts, tasks, math, Mermaid with ELK layout, folds, TOC, and footnotes.',
    importPath: '@tiag0ss/tsui/markdown',
    importNames: ['MarkdownEditor'],
    usage: `<MarkdownEditor
  value={markdown}
  onChange={setMarkdown}
  onUpload={async (file) => ({ url: URL.createObjectURL(file), name: file.name })}
/>`,
    props: [
      { name: 'value', type: 'string', description: 'Editor source.' },
      { name: 'onChange', type: '(value: string) => void', description: 'Called when the source changes.' },
      { name: 'onUpload', type: '(file: File) => Promise<{ url, name }>', description: 'Optional image upload. The library does not call application APIs.' },
      { name: 'defaultMode', type: "'edit' | 'split' | 'preview'", description: 'Initial editor mode.' },
    ],
    notes: ['Mermaid diagrams use ELK layout, orthogonal edges, and the active theme tokens. Click a diagram or Expand to open the lightbox.'],
  },
  {
    id: 'markdown-preview',
    title: 'Markdown preview',
    group: 'Content',
    summary: 'Read-only Markdown render with GFM, callouts, math, Mermaid, folds, TOC, and footnotes.',
    importPath: '@tiag0ss/tsui/markdown',
    importNames: ['MarkdownPreview', 'renderMarkdown'],
    usage: `<MarkdownPreview markdown={markdown} />`,
    props: [
      { name: 'markdown', type: 'string', description: 'Markdown source, including optional frontmatter.' },
      { name: 'className', type: 'string', description: 'Extra class names on the preview root.' },
    ],
  },

  {
    id: 'boards',
    title: 'Boards',
    group: 'Boards',
    index: true,
    summary: 'Kanban, Gantt, Timeline, and Scheduler. Pass generic models and persist through callbacks.',
  },
  {
    id: 'kanban',
    title: 'Kanban',
    group: 'Boards',
    summary: 'Column board with drag and drop, filters, and a column picker.',
    importPath: '@tiag0ss/tsui/kanban',
    importNames: ['KanbanBoard'],
    usage: `<KanbanBoard
  columns={[
    { id: 'backlog', label: 'Backlog' },
    { id: 'ready', label: 'Ready' },
    { id: 'doing', label: 'Doing', color: '#0d9488' },
    { id: 'review', label: 'Review' },
    { id: 'done', label: 'Done' },
  ]}
  items={[
    { id: '1', columnId: 'backlog', title: 'Audit tokens', subtitle: 'Light and dark', badge: 'design', meta: { owner: 'Ada' } },
    { id: '2', columnId: 'ready', title: 'Form kit', subtitle: 'Labels, password, selects', color: '#0d9488' },
    { id: '3', columnId: 'doing', title: 'Markdown editor', subtitle: 'Toolbar and upload', badge: 'docs', color: '#0369a1' },
    { id: '4', columnId: 'doing', title: 'Gantt tree', subtitle: 'Parent and child rows' },
    { id: '5', columnId: 'review', title: 'Docs shell', subtitle: 'Menu by type', color: '#7c3aed' },
    { id: '6', columnId: 'done', title: 'Theme pickers', badge: 'done' },
  ]}
  filters={[
    { id: 'q', label: 'Search', type: 'search', placeholder: 'Search cards' },
    { id: 'owner', label: 'Owner', type: 'select', field: 'meta.owner', options: [{ value: 'Ada', label: 'Ada' }] },
  ]}
  onItemMove={(payload) => setItems(payload.items)}
  onItemClick={(item) => showToast({ message: item.title })}
/>`,
    props: [
      { name: 'columns', type: 'KanbanColumn[]', description: 'Columns with id, label, and optional color.' },
      { name: 'items', type: 'KanbanItem[]', description: 'Cards with id, columnId, and title.' },
      { name: 'filters', type: 'KanbanFilterDef[]', description: 'Search, select, multiselect, or toggle filters.' },
      { name: 'onItemMove', type: '(payload) => void', description: 'Called after a card moves.' },
      { name: 'onItemClick', type: '(item) => void', description: 'Card click handler.' },
      { name: 'labels', type: 'KanbanBoardLabels', description: 'Translated toolbar strings.' },
    ],
  },
  {
    id: 'gantt',
    title: 'Gantt',
    group: 'Boards',
    summary: 'Timeline chart with groups, parent rows, scales, and optional editing.',
    importPath: '@tiag0ss/tsui/gantt',
    importNames: ['GanttChart'],
    usage: `<GanttChart
  editable
  onItemsChange={setItems}
  items={[
    { id: 'lib', label: 'TSUI 0.1', start: '2026-12-08', end: '2026-12-22', group: 'Release' },
    { id: 'theme', label: 'Themes', start: '2026-12-08', end: '2026-12-12', parentId: 'lib', color: '#0d9488' },
    { id: 'md', label: 'Markdown', start: '2026-12-11', end: '2026-12-18', parentId: 'lib', color: '#0369a1' },
    { id: 'boards', label: 'Boards', start: '2026-12-16', end: '2026-12-22', parentId: 'lib', color: '#059669' },
    { id: 'docs', label: 'Docs', start: '2026-12-19', end: '2026-12-21', group: 'Release', color: '#7c3aed' },
  ]}
/>`,
    props: [
      { name: 'items', type: 'GanttItem[]', description: 'Rows with id, label, start, end, optional group and parentId.' },
      { name: 'scale', type: "'day' | 'week' | 'month' | 'custom'", defaultValue: "'week'", description: 'Initial scale.' },
      { name: 'editable', type: 'boolean', description: 'Enables move and resize.' },
      { name: 'onItemsChange', type: '(items) => void', description: 'Called after an edit.' },
    ],
  },
  {
    id: 'timeline',
    title: 'Timeline',
    group: 'Boards',
    summary: 'Vertical event list with time, badge, and optional click handler.',
    importPath: '@tiag0ss/tsui/timeline',
    importNames: ['Timeline'],
    usage: `<Card>
  <Timeline
    items={[
      { id: 't1', title: 'Package scaffolded', at: '19 Dec 09:10', badge: 'setup', subtitle: 'pnpm, tsup, exports' },
      { id: 't2', title: 'Theme runtime landed', at: '19 Dec 14:40', color: '#0d9488' },
      { id: 't3', title: 'Markdown extracted', at: '19 Dec 18:05', subtitle: 'Preview, editor, Mermaid' },
      { id: 't4', title: 'Boards extracted', at: '19 Dec 21:20', badge: 'kanban' },
      { id: 't5', title: 'Docs playground', at: '19 Dec 23:33', subtitle: 'Menu by type' },
    ]}
  />
</Card>`,
    props: [
      { name: 'items', type: 'TimelineItem[]', description: 'Events with id, title, at, and optional subtitle, badge, color.' },
      { name: 'onItemClick', type: '(item) => void', description: 'Event click handler.' },
    ],
  },
  {
    id: 'scheduler',
    title: 'Scheduler',
    group: 'Boards',
    summary: 'Month calendar of dated events.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Scheduler'],
    usage: `<Scheduler
  events={[
    { id: '1', title: 'Design review', date: '2026-12-19' },
    { id: '2', title: 'Ship docs', date: '2026-12-22', color: '#0369a1' },
  ]}
/>`,
    props: [{ name: 'events', type: 'SchedulerEvent[]', description: 'Events with id, title, date, and optional color.' }],
  },
  {
    id: 'charts',
    title: 'Charts',
    group: 'Data display',
    hidden: true,
    summary: 'Bar, line, area, scatter, pie, radar, heatmap, and gauge charts with axes, legend, and wheel zoom.',
    importPath: '@tiag0ss/tsui',
    importNames: ['BarChart', 'LineChart', 'AreaChart', 'ScatterChart', 'PieChart', 'RadarChart', 'HeatmapChart', 'GaugeChart'],
    usage: `const chart = [
  { label: 'Mon', value: 8 },
  { label: 'Tue', value: 12 },
  { label: 'Wed', value: 7 },
  { label: 'Thu', value: 15 },
  { label: 'Fri', value: 11 },
];

<BarChart data={chart} />
<LineChart
  categories={chart.map((item) => item.label)}
  series={[
    { label: 'Open', values: chart.map((item) => item.value) },
    { label: 'Closed', values: [3, 5, 4, 6, 8] },
  ]}
/>
<AreaChart data={chart} />
<ScatterChart data={chart.map((item, index) => ({ x: index + 1, y: item.value, label: item.label }))} />
<PieChart data={chart.slice(0, 3)} />
<RadarChart
  categories={['Speed', 'Quality', 'Docs', 'Support', 'Themes']}
  series={[
    { label: 'TSUI', values: [8, 9, 7, 6, 9] },
    { label: 'Target', values: [7, 8, 8, 7, 8] },
  ]}
/>
<HeatmapChart
  data={[
    { x: 'Mon', y: 'Open', value: 4 },
    { x: 'Tue', y: 'Open', value: 7 },
    { x: 'Wed', y: 'Open', value: 3 },
    { x: 'Mon', y: 'Closed', value: 2 },
    { x: 'Tue', y: 'Closed', value: 5 },
    { x: 'Wed', y: 'Closed', value: 6 },
  ]}
/>
<GaugeChart value={72} label="Coverage" />`,
    props: [
      { name: 'data', type: 'ChartPoint[]', description: 'Points with label, value, and optional color.' },
      { name: 'series', type: 'ChartSeries[]', description: 'Named series for multi-line or grouped bars.' },
      { name: 'categories', type: 'string[]', description: 'X-axis labels when using series.' },
      { name: 'zoom', type: 'boolean', defaultValue: 'true', description: 'Wheel zoom on cartesian charts.' },
      { name: 'height', type: 'number', description: 'Cartesian chart height.' },
      { name: 'size', type: 'number', description: 'Pie chart size.' },
    ],
  },

  { id: 'color-picker', title: 'Color picker', group: 'Inputs', summary: 'Saturation panel, hue slider, hex, and RGB fields.', importPath: '@tiag0ss/tsui', importNames: ['ColorPicker'], usage: `const [color, setColor] = useState('#0d9488');\n<ColorPicker value={color} onChange={setColor} />`, props: [{ name: 'value', type: 'string', description: 'Hex color.' }, { name: 'onChange', type: '(color: string) => void', description: 'Called with the next hex color.' }] },
  { id: 'color-palette', title: 'Color palette', group: 'Inputs', summary: 'Swatch grid with a selected check.', importPath: '@tiag0ss/tsui', importNames: ['ColorPalette'], usage: `const [color, setColor] = useState('#2563eb');\n<ColorPalette value={color} onChange={setColor} />`, props: [{ name: 'colors', type: 'string[]', description: 'Hex swatches. Defaults to the library palette.' }, { name: 'value', type: 'string', description: 'Selected hex color.' }, { name: 'onChange', type: '(color: string) => void', description: 'Called with the next hex color.' }], notes: ['Color palette popover has its own page.'] },
  { id: 'file-uploader', title: 'File uploader', group: 'Inputs', summary: 'Drag-and-drop file picker. Pair it with Upload collection to show the queue.', importPath: '@tiag0ss/tsui', importNames: ['FileUploader'], usage: `<FileUploader multiple onFiles={(next) => setNames(next.map((file) => file.name))} />`, props: [{ name: 'onFiles', type: '(files: File[]) => void', description: 'Called with the chosen files.' }, { name: 'accept', type: 'string', description: 'Native accept filter.' }, { name: 'multiple', type: 'boolean', description: 'Allows several files.' }, { name: 'disabled', type: 'boolean', description: 'Disables picking and dropping.' }, { name: 'label', type: 'string', description: 'Button label.' }, { name: 'dropLabel', type: 'string', description: 'Drop-area copy.' }], notes: ['Upload collection has its own page and lists the chosen files.'] },
  { id: 'multi-input', title: 'Multi input', group: 'Inputs', summary: 'Token input with optional suggestions.', importPath: '@tiag0ss/tsui', importNames: ['MultiInput'], usage: `const [tokens, setTokens] = useState(['Ada']);\n<MultiInput tokens={tokens} onTokensChange={setTokens} suggestions={['Ada', 'Alan', 'Grace', 'Linus']} />`, props: [{ name: 'tokens', type: 'string[]', description: 'Current tokens.' }, { name: 'onTokensChange', type: '(tokens: string[]) => void', description: 'Called with the next token list.' }, { name: 'suggestions', type: 'string[]', description: 'Optional autocomplete values.' }, { name: 'placeholder', type: 'string', description: 'Empty-field hint.' }, { name: 'disabled', type: 'boolean', description: 'Disables adding and removing tokens.' }], notes: ['Tokenizer is the same control without suggestions and has its own page.'] },
  { id: 'search', title: 'Search', group: 'Inputs', summary: 'Search field with scopes, suggestions, and show more.', importPath: '@tiag0ss/tsui', importNames: ['Search'], usage: `<Search\n  value={query}\n  onChange={setQuery}\n  scope={scope}\n  onScopeChange={setScope}\n  scopes={[{ id: 'all', label: 'All' }, { id: 'people', label: 'People' }]}\n  suggestions={[\n    { id: '1', title: 'Ada Lovelace', description: 'Owner' },\n    { id: '2', title: 'Alan Turing', description: 'Editor' },\n    { id: '3', title: 'Grace Hopper', description: 'Reviewer' },\n    { id: '4', title: 'Linus Torvalds', description: 'Viewer' },\n    { id: '5', title: 'Margaret Hamilton', description: 'Owner' },\n    { id: '6', title: 'Katherine Johnson', description: 'Editor' },\n  ]}\n/>` },
  { id: 'range-slider', title: 'Range slider', group: 'Inputs', summary: 'Two-thumb slider for a numeric interval.', importPath: '@tiag0ss/tsui', importNames: ['RangeSlider'], usage: `const [range, setRange] = useState([20, 70]);\nconst [price, setPrice] = useState([15, 45]);\n<RangeSlider label="Score" value={range} onChange={setRange} min={0} max={100} />\n<RangeSlider label="Price" value={price} onChange={setPrice} min={10} max={80} step={5} />`, props: [{ name: 'value', type: '[number, number]', description: 'Start and end of the selected interval.' }, { name: 'onChange', type: '(value: [number, number]) => void', description: 'Called with the next interval.' }, { name: 'min', type: 'number', defaultValue: '0', description: 'Lowest selectable value.' }, { name: 'max', type: 'number', defaultValue: '100', description: 'Highest selectable value.' }, { name: 'step', type: 'number', defaultValue: '1', description: 'Increment between values.' }, { name: 'label', type: 'string', description: 'Visible field label.' }, { name: 'disabled', type: 'boolean', description: 'Disables both thumbs.' }] },
  { id: 'dynamic-date-range', title: 'Dynamic date range', group: 'Inputs', summary: 'Relative ranges such as Today or Last 7 days, plus a custom interval.', importPath: '@tiag0ss/tsui', importNames: ['DynamicDateRange'], usage: `const [range, setRange] = useState(() => resolveDynamicDateRange('thisWeek'));\n<DynamicDateRange value={range} onChange={setRange} />` },
  { id: 'form-layout', title: 'Form', group: 'Layout', summary: 'Form grid with groups and labelled items.', importPath: '@tiag0ss/tsui', importNames: ['Form', 'FormGroup', 'FormItem'], usage: `<Form columns={2}>\n  <FormGroup title="Identity">\n    <FormItem label="Name" required>\n      <TextBox defaultValue="Ada" />\n    </FormItem>\n    <FormItem label="Role">\n      <TextBox defaultValue="Owner" />\n    </FormItem>\n  </FormGroup>\n</Form>` },

  { id: 'icon', title: 'Icon', group: 'Data display', summary: 'Lucide stroke icon. Pass a name from ICON_NAMES.', importPath: '@tiag0ss/tsui', importNames: ['Icon'], usage: `<Icon name="search" size={20} />\n<Icon name="settings" size={20} />\n<Icon name="house" size={20} />\n<Icon name="pizza" size={20} />\n<Icon name="rocket" size={20} />\n<Icon name="triangle-exclamation-point" size={20} title="Warning" />\n<Button size="sm" variant="secondary">Browse all icons</Button>`, props: [{ name: 'name', type: 'IconName', description: 'Lucide icon name from ICON_NAMES.' }, { name: 'size', type: 'number', defaultValue: '16', description: 'Width and height in pixels.' }, { name: 'title', type: 'string', description: 'Accessible name. Omit for decorative icons.' }, { name: 'className', type: 'string', description: 'Extra class on the SVG.' }], notes: ['Icons come from Lucide. The full list lives on the Icons page, next to Theme.'] },
  { id: 'avatar-group', title: 'Avatar group', group: 'Data display', summary: 'Overlapping avatars with an overflow count.', importPath: '@tiag0ss/tsui', importNames: ['AvatarGroup'], usage: `<AvatarGroup items={[{ name: 'Ada' }, { name: 'Alan' }, { name: 'Grace' }, { name: 'Linus' }, { name: 'Margaret' }]} />` },
  { id: 'calendar-legend', title: 'Calendar legend', group: 'Inputs', summary: 'Legend of date types for Calendar.', importPath: '@tiag0ss/tsui', importNames: ['Calendar', 'CalendarLegend'], usage: `const [value, setValue] = useState('2026-12-19');\n<Calendar value={value} onChange={setValue} />\n<CalendarLegend\n  items={[\n    { id: 'today', label: 'Today', color: '#0d9488' },\n    { id: 'busy', label: 'Busy', color: '#d97706' },\n  ]}\n/>` },
  { id: 'carousel', title: 'Carousel', group: 'Data display', summary: 'Paged slides with previous, next, and dots.', importPath: '@tiag0ss/tsui', importNames: ['Carousel'], usage: `<Carousel>\n  <div>First slide</div>\n  <div>Second slide</div>\n  <div>Third slide</div>\n</Carousel>` },
  { id: 'expandable-text', title: 'Expandable text', group: 'Data display', summary: 'Long copy with show more and show less.', importPath: '@tiag0ss/tsui', importNames: ['ExpandableText'], usage: `<ExpandableText>\n  TSUI now includes the remaining UI5 React surfaces: color, upload, search, layouts, and dialogs. This paragraph is long enough to collapse until the reader asks for the rest of the copy.\n</ExpandableText>` },
  { id: 'media-gallery', title: 'Media gallery', group: 'Data display', summary: 'Main image with a thumbnail strip.', importPath: '@tiag0ss/tsui', importNames: ['MediaGallery'], usage: `<MediaGallery\n  items={[\n    { id: '1', src: 'https://picsum.photos/id/1015/640/360', alt: 'River', title: 'River' },\n    { id: '2', src: 'https://picsum.photos/id/1016/640/360', alt: 'Canyon', title: 'Canyon' },\n    { id: '3', src: 'https://picsum.photos/id/1025/640/360', alt: 'Pug', title: 'Pug' },\n  ]}\n/>` },
  { id: 'notification-list', title: 'Notification list', group: 'Feedback', summary: 'Persistent notification items with read state.', importPath: '@tiag0ss/tsui', importNames: ['NotificationList'], usage: `<NotificationList\n  items={[\n    { id: '1', title: 'Build ready', text: 'Playground compiled.', time: '2m' },\n    { id: '2', title: 'Theme saved', text: 'Synapse palette.', time: '1h', read: true },\n  ]}\n/>` },
  { id: 'object-status', title: 'Object status', group: 'Data display', summary: 'Status pill with a colour dot. inverted fills the pill with the semantic colour.', importPath: '@tiag0ss/tsui', importNames: ['ObjectStatus'], usage: `<ObjectStatus state="success">Active</ObjectStatus>\n<ObjectStatus state="warning">Pending</ObjectStatus>\n<ObjectStatus state="error">Blocked</ObjectStatus>\n<ObjectStatus state="info">In review</ObjectStatus>\n<ObjectStatus>Draft</ObjectStatus>\n<ObjectStatus state="success" inverted>Active</ObjectStatus>\n<ObjectStatus state="warning" inverted>Pending</ObjectStatus>\n<ObjectStatus state="error" inverted>Blocked</ObjectStatus>` },
  { id: 'analytical-card-header', title: 'Analytical card header', group: 'Data display', summary: 'KPI header with value, scale, and trend.', importPath: '@tiag0ss/tsui', importNames: ['AnalyticalCardHeader'], usage: `<AnalyticalCardHeader title="Revenue" subtitle="This month" value="12.4" scale="k EUR" trend="up" state="success" />` },
  { id: 'numeric-side-indicator', title: 'Numeric side indicator', group: 'Data display', summary: 'Compact numeric KPI.', importPath: '@tiag0ss/tsui', importNames: ['NumericSideIndicator'], usage: `<NumericSideIndicator title="Open tasks" number={18} unit="items" state="warning" />` },
  { id: 'hero-banner', title: 'Hero banner', group: 'Layout', summary: 'Page hero with title, subtitle, and actions.', importPath: '@tiag0ss/tsui', importNames: ['HeroBanner'], usage: `<HeroBanner title="TSUI" subtitle="Reusable React components." actions={<Button>Open docs</Button>} />` },
  { id: 'card-header', title: 'Card header', group: 'Layout', summary: 'Card heading with avatar, subtitle, and action.', importPath: '@tiag0ss/tsui', importNames: ['Card', 'CardHeader', 'Avatar', 'Button'], usage: `<Card>\n  <CardHeader title="Ada Lovelace" subtitle="Owner" avatar={<Avatar name="Ada" size="sm" />} action={<Button size="sm">Edit</Button>} />\n  Card body\n</Card>` },

  { id: 'message-view', title: 'Message view', group: 'Feedback', summary: 'Grouped validation messages with a details dialog.', importPath: '@tiag0ss/tsui', importNames: ['MessageView', 'MessageViewButton'], usage: `<MessageViewButton count={items.length} onClick={() => setOpen((value) => !value)} />\n{open ? (\n  <MessageView\n    items={[\n      { id: '1', title: 'Name is required', type: 'error', group: 'Form', details: 'Enter a name before saving.' },\n      { id: '2', title: 'Draft is unsaved', type: 'warning', group: 'Form', subtitle: 'Save before leaving the page.' },\n    ]}\n  />\n) : null}`, props: [{ name: 'items', type: 'MessageViewItem[]', description: 'Messages with id, title, and optional subtitle, type, group, and details.' }, { name: 'emptyLabel', type: 'string', defaultValue: "'No messages'", description: 'Copy shown when items is empty.' }, { name: 'count', type: 'number', description: 'MessageViewButton count.' }, { name: 'onClick', type: '() => void', description: 'MessageViewButton click handler, usually toggling the list.' }], notes: ['Click a message to open its details. Message view button toggles the list.'] },
  { id: 'message-box', title: 'Message box', group: 'Overlays', summary: 'Typed confirm or alert dialog, including the imperative showMessageBox helper.', importPath: '@tiag0ss/tsui', importNames: ['MessageBox', 'showMessageBox'], usage: `<Button variant="danger" onClick={() => setOpen(true)}>Confirm with MessageBox</Button>\n<Button variant="secondary" onClick={async () => {\n  const action = await showMessageBox({\n    type: 'warning',\n    title: 'Unsaved changes',\n    message: 'Leave this page without saving?',\n  });\n  showToast({ message: \`Action: \${action}\` });\n}}>Imperative warning</Button>\n<MessageBox\n  open={open}\n  type="confirm"\n  title="Delete board?"\n  message="Cards stay in the archive for 30 days."\n  confirmLabel="Delete"\n  onAction={onAction}\n/>`, props: [{ name: 'type', type: "'confirm' | 'information' | 'warning' | 'error' | 'success'", description: 'Dialog tone and button set.' }, { name: 'title', type: 'string', description: 'Dialog title.' }, { name: 'message', type: 'ReactNode', description: 'Dialog body.' }] },
  { id: 'time-clock', title: 'Time clock', group: 'Inputs', summary: 'Analog time clock. Defaults to 12-hour with AM/PM; set hour12={false} for 24-hour.', importPath: '@tiag0ss/tsui', importNames: ['TimeClock'], usage: `const [time, setTime] = useState('09:30');\nconst [hour12, setHour12] = useState(false);\n<Button size="sm" variant={hour12 ? 'secondary' : 'primary'} onClick={() => setHour12(false)}>24H</Button>\n<Button size="sm" variant={hour12 ? 'primary' : 'secondary'} onClick={() => setHour12(true)}>12H</Button>\n<TimeClock value={time} onChange={setTime} hour12={hour12} />`, props: [{ name: 'value', type: 'string', description: 'Time as HH:MM.' }, { name: 'onChange', type: '(value: string) => void', description: 'Called with the next time.' }, { name: 'hour12', type: 'boolean', defaultValue: 'true', description: 'Shows AM/PM. Set false for a 24-hour face.' }, { name: 'min', type: 'string', description: 'Earliest allowed HH:MM.' }, { name: 'max', type: 'string', description: 'Latest allowed HH:MM.' }], notes: ['Digital clock has its own page and uses 00–23. Time field also uses 24-hour HH:MM.'] },
  { id: 'time-range', title: 'Time range', group: 'Inputs', summary: 'Start and end time with optional clock pickers.', importPath: '@tiag0ss/tsui', importNames: ['TimeRangePicker'], usage: `const [range, setRange] = useState({ start: '09:00', end: '17:30' });\n<TimeRangePicker start={range.start} end={range.end} onChange={setRange} />` },
  { id: 'date-time-range', title: 'Date time range', group: 'Inputs', summary: 'Compact range field with a dual-month calendar, presets, and start/end times.', importPath: '@tiag0ss/tsui', importNames: ['DateTimeRangePicker'], usage: `const [range, setRange] = useState({ startDate: '2026-12-18', startTime: '09:00', endDate: '2026-12-22', endTime: '17:30' });\n<DateTimeRangePicker {...range} onChange={setRange} />` },
  { id: 'context-menu', title: 'Context menu', group: 'Navigation', summary: 'Right-click menu with nested items.', importPath: '@tiag0ss/tsui', importNames: ['ContextMenu'], usage: `<ContextMenu\n  items={[\n    { id: 'copy', label: 'Copy', onClick: copy },\n    { id: 'share', label: 'Share', children: [{ id: 'link', label: 'Copy link', onClick: copyLink }] },\n  ]}\n>\n  <div>Right click this area</div>\n</ContextMenu>` },

  { id: 'shell-bar', title: 'Shell bar', group: 'Navigation', summary: 'Application header with search, notifications, products, and user menu.', importPath: '@tiag0ss/tsui', importNames: ['ShellBar', 'Search', 'NotificationList', 'ProductSwitch', 'UserMenu'], usage: `<ShellBar\n  title="TSUI"\n  search={<Search value={query} onChange={setQuery} />}\n  notificationCount={2}\n  notifications={<NotificationList items={[{ id: '1', title: 'New comment', time: 'now' }]} />}\n  productSwitch={<ProductSwitch items={[{ id: 'docs', title: 'Docs', subtitle: 'Library' }]} />}\n  userMenu={<UserMenu name="Ada" subtitle="Owner" items={[{ id: 'out', label: 'Sign out' }]} />}\n/>` },
  {
    id: 'wizard',
    title: 'Wizard',
    group: 'Navigation',
    summary: 'Multi-step flow that uses Stepper for progress, plus content, validation, and finish.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Wizard'],
    usage: `<Wizard
  activeStep={step}
  onStepChange={setStep}
  onFinish={() => setStep(0)}
  steps={[
    { id: 'one', title: 'Account', content: <TextBox placeholder="Email" /> },
    { id: 'two', title: 'Profile', content: <TextBox placeholder="Name" /> },
    { id: 'three', title: 'Review', content: <p>Ready to finish.</p> },
  ]}
/>`,
    props: [
      { name: 'steps', type: 'WizardStep[]', description: 'Steps with title, content, and optional invalid/optional fields.' },
      { name: 'activeStep', type: 'number', description: 'Current step index.' },
      { name: 'onStepChange', type: '(step: number) => void', description: 'Called when the user changes step.' },
      { name: 'onFinish', type: '() => void', description: 'Called from the last step.' },
      { name: 'linear', type: 'boolean', defaultValue: 'true', description: 'Blocks jumping ahead to upcoming steps.' },
      { name: 'nextLabel / backLabel / finishLabel', type: 'string', description: 'Action labels.' },
    ],
  },
  {
    id: 'navigation-layout',
    title: 'Navigation layout',
    group: 'Layout',
    summary: 'Page shell with a collapsible navigation slot beside the main content.',
    importPath: '@tiag0ss/tsui',
    importNames: ['NavigationLayout'],
    usage: `<NavigationLayout\n  navigation={\n    <nav aria-label="Mailbox">\n      {['Inbox', 'Archive', 'Sent'].map((item) => (\n        <Button key={item} size="sm" variant={section === item ? 'secondary' : 'ghost'} onClick={() => setSection(item)}>\n          {item}\n        </Button>\n      ))}\n    </nav>\n  }\n>\n  <strong>{section}</strong>\n  <p>This shell places a collapsible navigation slot beside page content. Use Sidebar for the app rail.</p>\n</NavigationLayout>`,
    props: [
      { name: 'navigation', type: 'ReactNode', description: 'Content shown in the side slot while the layout is expanded.' },
      { name: 'children', type: 'ReactNode', description: 'Main page content.' },
      { name: 'defaultOpen', type: 'boolean', defaultValue: 'true', description: 'Starts expanded when the open state is uncontrolled.' },
      { name: 'open', type: 'boolean', description: 'Controlled expanded state.' },
      { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Called when the menu button expands or collapses the slot.' },
    ],
    notes: [
      'This is a two-column page shell. Collapse hides the navigation slot and leaves the menu button.',
      'Sidebar is the app rail, with pin, hover expand, items, and persistence. Use that for the product menu.',
    ],
  },

  { id: 'toolbar', title: 'Toolbar', group: 'Layout', summary: 'Action bar with spacer, separator, select, and overflow.', importPath: '@tiag0ss/tsui', importNames: ['Toolbar', 'ToolbarSpacer', 'ToolbarSeparator', 'ToolbarSelect'], usage: `<Toolbar overflow={<Button variant="toolbar" onClick={archive}>Archive</Button>}>\n  <Button variant="toolbar" onClick={createItem}>New</Button>\n  <ToolbarSeparator />\n  <ToolbarSelect value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter">\n    <option value="all">All</option>\n    <option value="open">Open</option>\n  </ToolbarSelect>\n  <ToolbarSpacer />\n  <Button variant="toolbar" onClick={save}>Save</Button>\n</Toolbar>`, notes: ['Toolbar lays out commands on a page. Wrap it in Page sticky chrome when the bar should stay at the top while the page scrolls.', 'Page sticky actions is the bottom commit row, such as Publish and Discard.'] },
  { id: 'split-button', title: 'Split button', group: 'Inputs', summary: 'Primary action with a secondary menu.', importPath: '@tiag0ss/tsui', importNames: ['SplitButton'], usage: `<SplitButton\n  label="Save"\n  onClick={save}\n  items={[\n    { id: 'draft', label: 'Save draft', onClick: saveDraft },\n    { id: 'copy', label: 'Save copy', onClick: saveCopy },\n  ]}\n/>` },
  { id: 'splitter', title: 'Splitter layout', group: 'Layout', summary: 'Two resizable panes.', importPath: '@tiag0ss/tsui', importNames: ['SplitterLayout'], usage: `<SplitterLayout start={<p>Left pane</p>} end={<p>Right pane</p>} />` },
  { id: 'panel', title: 'Panel', group: 'Layout', summary: 'Collapsible section with a header.', importPath: '@tiag0ss/tsui', importNames: ['Panel'], usage: `<Panel header="Details">Panel body</Panel>` },
  { id: 'page-layout', title: 'Page', group: 'Layout', summary: 'Page shell with header, body, and footer. Bar is the compact header/footer strip.', importPath: '@tiag0ss/tsui', importNames: ['Page', 'Bar'], usage: `<Page header={<Bar start="Inbox" middle="12 items" end={<Button size="sm">New</Button>} />} footer={<Bar middle="Footer" />}>\n  Page body\n</Page>` },
  {
    id: 'dynamic-page',
    title: 'Dynamic page',
    group: 'Layout',
    summary: 'Page title with a header that can stay pinned while the body scrolls.',
    importPath: '@tiag0ss/tsui',
    importNames: ['DynamicPage', 'FilterBar', 'FilterBarField', 'TextBox'],
    usage: `<DynamicPage\n  className="pg-dynamic-page"\n  title="Orders"\n  subtitle="This week"\n  actions={<Button size="sm">New order</Button>}\n  header={\n    <FilterBar>\n      <FilterBarField label="Customer">\n        <TextBox placeholder="Customer" />\n      </FilterBarField>\n    </FilterBar>\n  }\n>\n  {Array.from({ length: 12 }, (_, index) => (\n    <Paper key={index}>\n      <strong>Order {1840 + index}</strong>\n      <p>Customer {index % 2 === 0 ? 'Northwind' : 'Contoso'} · {index % 3 === 0 ? 'Open' : 'Shipped'}</p>\n    </Paper>\n  ))}\n</DynamicPage>`,
    props: [
      { name: 'title', type: 'string', description: 'Page title. Stays visible while the body scrolls.' },
      { name: 'subtitle', type: 'string', description: 'Secondary line under the title.' },
      { name: 'actions', type: 'ReactNode', description: 'Actions shown beside the pin control.' },
      { name: 'header', type: 'ReactNode', description: 'Header content such as filters. Pin keeps it expanded during scroll.' },
      { name: 'children', type: 'ReactNode', description: 'Scrollable page body.' },
      { name: 'pinned', type: 'boolean', description: 'Controlled pin state. When true, the header stays expanded.' },
      { name: 'defaultPinned', type: 'boolean', defaultValue: 'true', description: 'Initial pin state when uncontrolled.' },
      { name: 'onPinnedChange', type: '(pinned: boolean) => void', description: 'Called when the pin control changes.' },
      { name: 'className', type: 'string', description: 'Extra class name. Give the page a height so the body can scroll.' },
    ],
    notes: [
      'Pin keeps the header expanded while the body scrolls. Unpin lets the header collapse after the body leaves the top.',
      'When the header is collapsed, Show header brings it back without scrolling to the top.',
    ],
  },
  {
    id: 'dynamic-side-content',
    title: 'Dynamic side content',
    group: 'Layout',
    summary: 'Main content with a responsive side pane that can change width, side, and visibility.',
    importPath: '@tiag0ss/tsui',
    importNames: ['DynamicSideContent'],
    usage: `<Button size="sm" variant={sidePosition === 'start' ? 'secondary' : 'ghost'} onClick={() => setSidePosition('start')}>Side start</Button>\n<Button size="sm" variant={sidePosition === 'end' ? 'secondary' : 'ghost'} onClick={() => setSidePosition('end')}>Side end</Button>\n<Button size="sm" variant={showSide ? 'secondary' : 'ghost'} onClick={() => setShowSide((value) => !value)}>{showSide ? 'Hide side' : 'Show side'}</Button>\n<Button size="sm" variant={equalSplit ? 'secondary' : 'ghost'} onClick={() => setEqualSplit((value) => !value)}>Equal split</Button>\n<DynamicSideContent\n  sidePosition={sidePosition}\n  showSide={showSide}\n  equalSplit={equalSplit}\n  sideWidth="18rem"\n  main={\n    <Paper>\n      <strong>Invoice 2048</strong>\n      <p>Main content stays flexible. The side pane can move, hide, or share the width equally.</p>\n    </Paper>\n  }\n  side={\n    <>\n      <strong>Details</strong>\n      <p>Due 12 Jan · EUR 1,240 · Status Open</p>\n    </>\n  }\n/>`,
    props: [
      { name: 'main', type: 'ReactNode', description: 'Primary content.' },
      { name: 'side', type: 'ReactNode', description: 'Side pane content.' },
      { name: 'sidePosition', type: "'start' | 'end'", defaultValue: "'end'", description: 'Places the side pane before or after the main content on wide screens.' },
      { name: 'sideWidth', type: 'number | string', defaultValue: "'16rem'", description: 'Width of the side pane. Numbers are treated as pixels.' },
      { name: 'showSide', type: 'boolean', defaultValue: 'true', description: 'Hides the side pane when false.' },
      { name: 'equalSplit', type: 'boolean', defaultValue: 'false', description: 'Gives main and side equal columns on wide screens.' },
      { name: 'stackBelow', type: 'number', defaultValue: '900', description: 'Viewport width in pixels below which the panes stack.' },
      { name: 'className', type: 'string', description: 'Extra class name.' },
    ],
    notes: ['Below stackBelow the side pane moves under the main content.'],
  },
  { id: 'flexible-column-layout', title: 'Flexible column layout', group: 'Layout', summary: 'One to three column master-detail layout.', importPath: '@tiag0ss/tsui', importNames: ['FlexibleColumnLayout'], usage: `<FlexibleColumnLayout start={<p>List</p>} mid={<p>Detail</p>} />` },
  { id: 'object-page', title: 'Object page', group: 'Layout', summary: 'Object header with anchored sections.', importPath: '@tiag0ss/tsui', importNames: ['ObjectPage'], usage: `<ObjectPage\n  title="Ada Lovelace"\n  subtitle="Owner"\n  sections={[\n    { id: 'about', title: 'About', content: 'Profile details.' },\n    { id: 'activity', title: 'Activity', content: 'Recent changes.' },\n  ]}\n/>` },
  {
    id: 'filter-bar',
    title: 'Filter bar',
    group: 'Layout',
    summary: 'Labeled filter fields, applied chips, and actions for narrowing a list.',
    importPath: '@tiag0ss/tsui',
    importNames: ['FilterBar', 'FilterBarField', 'TextBox', 'SearchableSelect', 'Button', 'Chip', 'Table'],
    usage: `const people = [
  { id: '1', name: 'Ada Lovelace', role: 'Editor', status: 'Active' },
  { id: '2', name: 'Grace Hopper', role: 'Admin', status: 'Active' },
  { id: '3', name: 'Alan Turing', role: 'Viewer', status: 'Invited' },
  { id: '4', name: 'Katherine Johnson', role: 'Editor', status: 'Active' },
  { id: '5', name: 'Donald Knuth', role: 'Admin', status: 'Disabled' },
];
<FilterBar
  collapsible
  activeCount={appliedCount}
  onClear={clear}
  applied={appliedChips}
  actions={<Button onClick={apply}>Apply</Button>}
>
  <FilterBarField label="Name">
    <TextBox value={name} onChange={(event) => setName(event.target.value)} placeholder="Search people" />
  </FilterBarField>
  <FilterBarField label="Role">
    <SearchableSelect
      value={role}
      onChange={setRole}
      placeholder="All roles"
      options={[
        { value: '', label: 'All roles' },
        { value: 'Admin', label: 'Admin' },
        { value: 'Editor', label: 'Editor' },
        { value: 'Viewer', label: 'Viewer' },
      ]}
    />
  </FilterBarField>
  <FilterBarField label="Status">
    <SearchableSelect
      value={status}
      onChange={setStatus}
      placeholder="All statuses"
      options={[
        { value: '', label: 'All statuses' },
        { value: 'Active', label: 'Active' },
        { value: 'Invited', label: 'Invited' },
        { value: 'Disabled', label: 'Disabled' },
      ]}
    />
  </FilterBarField>
</FilterBar>
<Table
  columns={[
    { id: 'name', header: 'Name', accessor: (row) => row.name },
    { id: 'role', header: 'Role', accessor: (row) => row.role },
    { id: 'status', header: 'Status', accessor: (row) => row.status },
  ]}
  rows={filteredPeople}
  emptyMessage="No people match these filters."
/>`,
    props: [
      { name: 'children', type: 'ReactNode', description: 'Filter fields. Prefer FilterBarField for labels.' },
      { name: 'actions', type: 'ReactNode', description: 'Apply, reset, or other actions.' },
      { name: 'applied', type: 'ReactNode', description: 'Chips or summary of the filters currently in use.' },
      { name: 'activeCount', type: 'number', defaultValue: '0', description: 'Badge shown next to the title.' },
      { name: 'onClear', type: '() => void', description: 'Shows Clear when activeCount is greater than zero.' },
      { name: 'collapsible', type: 'boolean', defaultValue: 'false', description: 'Lets the user hide the fields.' },
    ],
  },

  { id: 'action-sheet', title: 'Action sheet', group: 'Overlays', summary: 'Bottom sheet of actions.', importPath: '@tiag0ss/tsui', importNames: ['ActionSheet'], usage: `<Button onClick={() => setOpen(true)}>Open actions</Button>\n<ActionSheet\n  open={open}\n  actions={[{ id: 'edit', label: 'Edit' }, { id: 'delete', label: 'Delete', danger: true }]}\n  onClose={() => setOpen(false)}\n/>` },
  { id: 'select-dialog', title: 'Select dialog', group: 'Overlays', summary: 'Searchable single or multi selection dialog.', importPath: '@tiag0ss/tsui', importNames: ['SelectDialog'], usage: `<Button onClick={() => setOpen(true)}>Select people</Button>\n<SelectDialog\n  open={open}\n  multiple\n  items={[{ id: 'ada', title: 'Ada Lovelace' }, { id: 'alan', title: 'Alan Turing' }]}\n  selectedIds={ids}\n  onConfirm={setIds}\n  onClose={() => setOpen(false)}\n/>` },
  { id: 'view-settings', title: 'View settings', group: 'Overlays', summary: 'Dialog for sort, filter, and group.', importPath: '@tiag0ss/tsui', importNames: ['ViewSettingsDialog'], usage: `<Button onClick={() => setOpen(true)}>View settings</Button>\n<ViewSettingsDialog\n  open={open}\n  sortFields={[{ id: 'name', label: 'Name' }, { id: 'role', label: 'Role' }]}\n  filterFields={[{ id: 'role', label: 'Role', options: ['Owner', 'Editor'] }]}\n  groupFields={[{ id: 'role', label: 'Role' }]}\n  onConfirm={apply}\n  onClose={() => setOpen(false)}\n/>` },
  { id: 'variant-management', title: 'Variant management', group: 'Inputs', summary: 'Saved view selector.', importPath: '@tiag0ss/tsui', importNames: ['VariantManagement'], usage: `<VariantManagement\n  value={view}\n  onChange={setView}\n  onSave={saveView}\n  variants={[\n    { id: 'default', label: 'Standard' },\n    { id: 'compact', label: 'Compact' },\n  ]}\n/>` },
  { id: 'user-settings', title: 'User settings', group: 'Overlays', summary: 'Settings dialog with appearance pickers.', importPath: '@tiag0ss/tsui', importNames: ['UserSettingsDialog'], usage: `<Button onClick={() => setOpen(true)}>Open settings</Button>\n<UserSettingsDialog open={open} onClose={() => setOpen(false)} />` },
  { id: 'upload-collection', title: 'Upload collection', group: 'Inputs', summary: 'Queue of files after they are chosen. It shows name, size, progress, and remove.', importPath: '@tiag0ss/tsui', importNames: ['UploadCollection', 'FileUploader'], usage: `<FileUploader multiple onFiles={addFiles} />\n<UploadCollection\n  items={[\n    { id: '1', name: 'notes.md', size: 2400, status: 'done' },\n    { id: '2', name: 'diagram.png', size: 88000, status: 'uploading', progress: 45 },\n  ]}\n  onRemove={(id) => setFiles((current) => current.filter((item) => item.id !== id))}\n/>`, props: [{ name: 'items', type: 'UploadedFile[]', description: 'Files with id, name, optional size, status, progress, and error.' }, { name: 'onRemove', type: '(id: string) => void', description: 'Shows a remove button for each file.' }, { name: 'emptyLabel', type: 'string', defaultValue: "'No files'", description: 'Copy shown when the queue is empty.' }], notes: ['Upload collection does not pick files. Use File uploader to choose them, then pass the queue here.'] },
  { id: 'barcode-scanner', title: 'Barcode scanner', group: 'Overlays', summary: 'Camera dialog that uses BarcodeDetector when the browser supports it.', importPath: '@tiag0ss/tsui', importNames: ['BarcodeScannerDialog'], usage: `<Button onClick={() => setOpen(true)}>Scan</Button>\n<BarcodeScannerDialog open={open} onScan={setCode} onClose={() => setOpen(false)} />\n{code ? <p>{code}</p> : null}` },

  { id: 'label', title: 'Label', group: 'Inputs', summary: 'Form label with optional required marker and hint.', importPath: '@tiag0ss/tsui', importNames: ['Label'], usage: `<Label htmlFor="email" required hint="Used for sign-in.">Email</Label>\n<TextBox id="email" type="email" />`, props: [{ name: 'required', type: 'boolean', description: 'Shows a required marker.' }, { name: 'hint', type: 'ReactNode', description: 'Helper text under the label.' }] },
  { id: 'calendar', title: 'Calendar', group: 'Inputs', summary: 'Month grid for picking an ISO date.', importPath: '@tiag0ss/tsui', importNames: ['Calendar'], usage: `const [date, setDate] = useState('2026-12-19');\n<Calendar value={date} onChange={setDate} />` },
  { id: 'date-field', title: 'Date field', group: 'Inputs', summary: 'Keyboard date field with day, month, and year sections. There is no calendar popover.', importPath: '@tiag0ss/tsui', importNames: ['DateField'], usage: `const [date, setDate] = useState('2026-12-19');\n<DateField value={date} onChange={setDate} />`, props: [{ name: 'value', type: 'string', description: 'ISO date, or empty while the sections are incomplete.' }, { name: 'onChange', type: '(value: string) => void', description: 'Called when the date is complete or cleared.' }, { name: 'min', type: 'string', description: 'Earliest accepted ISO date.' }, { name: 'max', type: 'string', description: 'Latest accepted ISO date.' }], notes: ['Arrow keys move between sections and change the active value.', 'Type digits to fill a section. A completed day or month moves to the next section.'] },
  { id: 'time-field', title: 'Time field', group: 'Inputs', summary: 'Keyboard time field with hour and minute sections. There is no clock popover.', importPath: '@tiag0ss/tsui', importNames: ['TimeField'], usage: `const [time, setTime] = useState('09:30');\n<TimeField value={time} onChange={setTime} />`, props: [{ name: 'value', type: 'string', description: 'HH:MM, or empty while the sections are incomplete.' }, { name: 'onChange', type: '(value: string) => void', description: 'Called when the time is complete or cleared.' }] },
  { id: 'time-picker', title: 'Time picker', group: 'Inputs', summary: 'Time field that stores HH:MM.', importPath: '@tiag0ss/tsui', importNames: ['TimePicker'], usage: `const [time, setTime] = useState('09:30');\n<TimePicker value={time} onChange={setTime} />` },
  { id: 'date-time-picker', title: 'Date time picker', group: 'Inputs', summary: 'Date and time on one control.', importPath: '@tiag0ss/tsui', importNames: ['DateTimePicker'], usage: `const [value, setValue] = useState({ date: '2026-12-19', time: '09:30' });\n<DateTimePicker date={value.date} time={value.time} onChange={setValue} />` },
  { id: 'date-range-picker', title: 'Date range picker', group: 'Inputs', summary: 'Compact range field with presets and a dual-month calendar.', importPath: '@tiag0ss/tsui', importNames: ['DateRangePicker'], usage: `const [range, setRange] = useState({ start: '2026-12-18', end: '2026-12-22' });\n<DateRangePicker start={range.start} end={range.end} onChange={setRange} />` },
  { id: 'tokenizer', title: 'Tokenizer', group: 'Inputs', summary: 'Token input without suggestions. Multi input is the same control with suggestions.', importPath: '@tiag0ss/tsui', importNames: ['Tokenizer'], usage: `const [tokens, setTokens] = useState(['Ada']);\n<Tokenizer tokens={tokens} onTokensChange={setTokens} placeholder="Add a name" />`, props: [{ name: 'tokens', type: 'string[]', description: 'Current tokens.' }, { name: 'onTokensChange', type: '(tokens: string[]) => void', description: 'Called with the next token list.' }, { name: 'placeholder', type: 'string', description: 'Empty-field hint.' }], notes: ['Tokenizer is Multi input without the suggestions list. Press Enter to add a token.'] },
  { id: 'digital-clock', title: 'Digital clock', group: 'Inputs', summary: 'Hour and minute columns for picking a time. Hours are 00–23.', importPath: '@tiag0ss/tsui', importNames: ['DigitalClock'], usage: `const [time, setTime] = useState('09:30');\n<DigitalClock value={time} onChange={setTime} />`, props: [{ name: 'value', type: 'string', description: 'Time as HH:MM.' }, { name: 'onChange', type: '(value: string) => void', description: 'Called with the next time.' }, { name: 'minuteStep', type: 'number', defaultValue: '5', description: 'Minute increment.' }, { name: 'min', type: 'string', description: 'Earliest allowed HH:MM.' }, { name: 'max', type: 'string', description: 'Latest allowed HH:MM.' }] },
  { id: 'color-palette-popover', title: 'Color palette popover', group: 'Inputs', summary: 'Trigger that opens a color palette.', importPath: '@tiag0ss/tsui', importNames: ['ColorPalettePopover'], usage: `const [color, setColor] = useState('#2563eb');\n<ColorPalettePopover value={color} onChange={setColor} />` },

  { id: 'count-badge', title: 'Count badge', group: 'Data display', summary: 'Numeric badge overlaid on another control.', importPath: '@tiag0ss/tsui', importNames: ['CountBadge'], usage: `<CountBadge count={4}>\n  <Button variant="secondary">Inbox</Button>\n</CountBadge>` },
  { id: 'segmented-tag-badge', title: 'Segmented tag badge', group: 'Data display', summary: 'Badge that splits names such as product/ui into adjacent segments.', importPath: '@tiag0ss/tsui', importNames: ['SegmentedTagBadge'], usage: `<SegmentedTagBadge name="product/ui" />\n<SegmentedTagBadge name="design/system/tokens" color="#0d9488" />\n<SegmentedTagBadge name="docs" />`, props: [{ name: 'name', type: 'string', description: 'Slash-separated tag path.' }, { name: 'color', type: 'string', description: 'Optional accent colour for the border and text.' }] },
  { id: 'user-avatar', title: 'User avatar', group: 'Data display', summary: 'Initials avatar with a stable hue from a user id.', importPath: '@tiag0ss/tsui', importNames: ['UserAvatar'], usage: `<UserAvatar userId="ada" name="Ada Lovelace" />\n<UserAvatar userId="grace" name="Grace Hopper" size="lg" />` },
  { id: 'avatar-badge', title: 'Avatar badge', group: 'Data display', summary: 'Status or count badge on an avatar.', importPath: '@tiag0ss/tsui', importNames: ['AvatarBadge'], usage: `<AvatarBadge status="online"><Avatar name="Ada Lovelace" /></AvatarBadge>\n<AvatarBadge count={3}><Avatar name="Alan Turing" /></AvatarBadge>` },

  { id: 'page-loading-skeleton', title: 'Page loading skeleton', group: 'Feedback', summary: 'Placeholder blocks for a page shell while content loads.', importPath: '@tiag0ss/tsui', importNames: ['PageLoadingSkeleton'], usage: `<PageLoadingSkeleton />`, props: [{ name: '(none)', type: '—', description: 'No props. Renders a header, toolbar, and body placeholder.' }], notes: ['Use this while a page shell is loading.'] },

  { id: 'page-tabs', title: 'Page tabs', group: 'Navigation', summary: 'Page-level tab list. Tabs is the same control with a simpler API.', importPath: '@tiag0ss/tsui', importNames: ['PageTabs'], usage: `<PageTabs\n  activeId={tab}\n  onChange={setTab}\n  tabs={[\n    { id: 'overview', label: 'Overview' },\n    { id: 'activity', label: 'Activity' },\n  ]}\n/>` },
  { id: 'product-switch', title: 'Product switch', group: 'Navigation', summary: 'Grid menu for switching products.', importPath: '@tiag0ss/tsui', importNames: ['ProductSwitch'], usage: `<ProductSwitch items={[{ id: 'docs', title: 'Docs', subtitle: 'Library' }, { id: 'boards', title: 'Boards', subtitle: 'Kanban' }]} />` },
  { id: 'user-menu', title: 'User menu', group: 'Navigation', summary: 'Avatar trigger with account actions.', importPath: '@tiag0ss/tsui', importNames: ['UserMenu'], usage: `<UserMenu name="Ada" subtitle="Owner" items={[{ id: 'out', label: 'Sign out' }]} />` },

  { id: 'box', title: 'Box', group: 'Layout', summary: 'Generic layout element. Defaults to a div.', importPath: '@tiag0ss/tsui', importNames: ['Box'], usage: `<Box>Content</Box>` },
  { id: 'stack', title: 'Stack', group: 'Layout', summary: 'Flex stack with gap, alignment, and wrapping.', importPath: '@tiag0ss/tsui', importNames: ['Stack'], usage: `<Stack gap={4}>\n  <Stack gap={3}>\n    <Paper>\n      <strong>Inbox</strong>\n      <p>12 unread messages</p>\n    </Paper>\n    <Paper>\n      <strong>Archive</strong>\n      <p>Filed conversations</p>\n    </Paper>\n  </Stack>\n  <Stack direction="row" gap={2} align="center" wrap>\n    <Button>Save</Button>\n    <Button variant="secondary">Save draft</Button>\n    <Button variant="ghost">Cancel</Button>\n  </Stack>\n</Stack>` },
  {
    id: 'container',
    title: 'Container',
    group: 'Layout',
    summary: 'Centered content column with a max width.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Container'],
    usage: `{(['sm', 'md', 'lg', 'xl', false] as const).map((value) => (\n  <Button key={String(value)} size="sm" variant={maxWidth === value ? 'secondary' : 'ghost'} onClick={() => setMaxWidth(value)}>\n    {value === false ? 'Full' : value}\n  </Button>\n))}\n<Container maxWidth={maxWidth}>\n  <Paper>\n    <strong>Centered column</strong>\n    <p>maxWidth {maxWidth === false ? 'false' : maxWidth}. The column stays in the middle of the page and stops growing past the selected width.</p>\n  </Paper>\n</Container>`,
    props: [
      { name: 'maxWidth', type: "false | 'sm' | 'md' | 'lg' | 'xl'", defaultValue: "'lg'", description: 'Column width: sm 40rem, md 56rem, lg 72rem, xl 88rem. false uses the full parent width.' },
      { name: 'children', type: 'ReactNode', description: 'Nested content.' },
      { name: 'className', type: 'string', description: 'Extra class name.' },
    ],
    notes: ['The column is centered and keeps horizontal padding. Switch maxWidth to see the column grow or shrink.'],
  },
  { id: 'grid', title: 'Grid', group: 'Layout', summary: 'CSS grid with optional GridItem spans.', importPath: '@tiag0ss/tsui', importNames: ['Grid', 'GridItem'], usage: `<Grid columns={3} gap={3}>\n  <GridItem span={2}>\n    <Paper>Grid span 2</Paper>\n  </GridItem>\n  <GridItem span={1}>\n    <Paper elevation={2}>Paper</Paper>\n  </GridItem>\n</Grid>` },
  { id: 'masonry', title: 'Masonry', group: 'Layout', summary: 'Column masonry for uneven blocks.', importPath: '@tiag0ss/tsui', importNames: ['Masonry'], usage: `<Masonry columns={3}>\n  <Card>Short</Card>\n  <Card>Taller masonry block with extra copy so the columns stagger.</Card>\n  <Card>Another card</Card>\n</Masonry>` },
  { id: 'paper', title: 'Paper', group: 'Layout', summary: 'Elevated surface.', importPath: '@tiag0ss/tsui', importNames: ['Paper'], usage: `<Paper elevation={2}>Paper</Paper>` },
  { id: 'divider', title: 'Divider', group: 'Layout', summary: 'Horizontal or vertical rule.', importPath: '@tiag0ss/tsui', importNames: ['Divider'], usage: `<p>Above</p>\n<Divider />\n<p>Below</p>` },
  { id: 'bar', title: 'Bar', group: 'Layout', summary: 'Compact header or footer strip with start, middle, and end slots.', importPath: '@tiag0ss/tsui', importNames: ['Bar'], usage: `<Bar start="Inbox" middle="12 items" end={<Button size="sm">New</Button>} />` },
  { id: 'collapsible-filter-panel', title: 'Collapsible filter panel', group: 'Layout', summary: 'Filter section that expands and collapses, with an optional Clear action.', importPath: '@tiag0ss/tsui', importNames: ['CollapsibleFilterPanel'], usage: `<CollapsibleFilterPanel title="Saved filters" activeCount={assigned ? 1 : 0} defaultOpen onClear={() => setAssigned(false)}>\n  <Checkbox label="Assigned to me" checked={assigned} onChange={(event) => setAssigned(event.target.checked)} />\n</CollapsibleFilterPanel>`, props: [{ name: 'title', type: 'string', defaultValue: "'Filters'", description: 'Header label.' }, { name: 'activeCount', type: 'number', defaultValue: '0', description: 'Count shown next to the title.' }, { name: 'defaultOpen', type: 'boolean', defaultValue: 'false', description: 'Starts expanded when true.' }, { name: 'onClear', type: '() => void', description: 'Shows Clear when activeCount is greater than zero.' }] },
  {
    id: 'page-sticky-chrome',
    title: 'Page sticky chrome',
    group: 'Layout',
    summary: 'Sticky wrapper that keeps page header content at the top while the body scrolls.',
    importPath: '@tiag0ss/tsui',
    importNames: ['PageStickyChrome'],
    usage: `<div className="pg-scroll-frame">\n  <PageStickyChrome>\n    <strong>Order 1842</strong>\n    <span>Open</span>\n  </PageStickyChrome>\n  {Array.from({ length: 10 }, (_, index) => (\n    <p key={index}>Line {index + 1}. Page sticky chrome keeps the page header in view while the body scrolls.</p>\n  ))}\n</div>`,
    props: [
      { name: 'children', type: 'ReactNode', description: 'Header content such as a title, filters, or Toolbar.' },
      { name: 'className', type: 'string', description: 'Extra class name.' },
    ],
    notes: [
      'Place this at the start of a scrolling region. It sticks to the top.',
      'Use Toolbar inside chrome when the page needs an action bar. Page sticky actions belong at the end of the body.',
    ],
  },
  {
    id: 'page-sticky-actions',
    title: 'Page sticky actions',
    group: 'Layout',
    summary: 'Sticky action row that stays at the bottom of a scrolling page.',
    importPath: '@tiag0ss/tsui',
    importNames: ['PageStickyActions'],
    usage: `<div className="pg-scroll-frame">\n  {Array.from({ length: 10 }, (_, index) => (\n    <p key={index}>Line {index + 1}. Page sticky actions keep the commit row in view while the body scrolls.</p>\n  ))}\n  <PageStickyActions>\n    <Button size="sm">Publish</Button>\n    <Button size="sm" variant="ghost">Discard</Button>\n  </PageStickyActions>\n</div>`,
    props: [
      { name: 'children', type: 'ReactNode', description: 'Commit actions such as Publish and Discard.' },
      { name: 'className', type: 'string', description: 'Extra class name.' },
    ],
    notes: [
      'Place this after the page body. It sticks to the bottom of the nearest scrolling region.',
      'This is a positioning wrapper. Toolbar is the command bar with spacer, separator, select, and overflow.',
    ],
  },

  { id: 'mermaid-lightbox', title: 'Mermaid lightbox', group: 'Overlays', summary: 'Full-screen diagram preview with fit, pan, and zoom.', importPath: '@tiag0ss/tsui', importNames: ['MermaidLightbox'], usage: `<Button onClick={() => setSvg(diagram)}>Open diagram</Button>\n<MermaidLightbox svgHtml={svg} onClose={() => setSvg(null)} />` },

  { id: 'bar-chart', title: 'Bar chart', group: 'Data display', summary: 'Bar chart with axes and optional wheel zoom.', importPath: '@tiag0ss/tsui', importNames: ['BarChart'], usage: `const chart = [\n  { label: 'Mon', value: 8 },\n  { label: 'Tue', value: 12 },\n  { label: 'Wed', value: 7 },\n  { label: 'Thu', value: 15 },\n  { label: 'Fri', value: 11 },\n];\n<BarChart data={chart} />` },
  { id: 'line-chart', title: 'Line chart', group: 'Data display', summary: 'Line chart with one or more series.', importPath: '@tiag0ss/tsui', importNames: ['LineChart'], usage: `const chart = [\n  { label: 'Mon', value: 8 },\n  { label: 'Tue', value: 12 },\n  { label: 'Wed', value: 7 },\n  { label: 'Thu', value: 15 },\n  { label: 'Fri', value: 11 },\n];\n<LineChart\n  categories={chart.map((item) => item.label)}\n  series={[\n    { label: 'Open', values: chart.map((item) => item.value) },\n    { label: 'Closed', values: [3, 5, 4, 6, 8] },\n  ]}\n/>` },
  { id: 'area-chart', title: 'Area chart', group: 'Data display', summary: 'Filled line chart.', importPath: '@tiag0ss/tsui', importNames: ['AreaChart'], usage: `const chart = [\n  { label: 'Mon', value: 8 },\n  { label: 'Tue', value: 12 },\n  { label: 'Wed', value: 7 },\n  { label: 'Thu', value: 15 },\n  { label: 'Fri', value: 11 },\n];\n<AreaChart data={chart} />` },
  { id: 'scatter-chart', title: 'Scatter chart', group: 'Data display', summary: 'Scatter plot of x/y points.', importPath: '@tiag0ss/tsui', importNames: ['ScatterChart'], usage: `const chart = [\n  { label: 'Mon', value: 8 },\n  { label: 'Tue', value: 12 },\n  { label: 'Wed', value: 7 },\n  { label: 'Thu', value: 15 },\n  { label: 'Fri', value: 11 },\n];\n<ScatterChart data={chart.map((item, index) => ({ x: index + 1, y: item.value, label: item.label }))} />` },
  { id: 'pie-chart', title: 'Pie chart', group: 'Data display', summary: 'Pie chart with a legend.', importPath: '@tiag0ss/tsui', importNames: ['PieChart'], usage: `const chart = [\n  { label: 'Mon', value: 8 },\n  { label: 'Tue', value: 12 },\n  { label: 'Wed', value: 7 },\n  { label: 'Thu', value: 15 },\n  { label: 'Fri', value: 11 },\n];\n<PieChart data={chart.slice(0, 3)} />` },
  { id: 'radar-chart', title: 'Radar chart', group: 'Data display', summary: 'Radar chart for comparing several metrics.', importPath: '@tiag0ss/tsui', importNames: ['RadarChart'], usage: `<RadarChart\n  categories={['Speed', 'Quality', 'Docs', 'Support', 'Themes']}\n  series={[\n    { label: 'TSUI', values: [8, 9, 7, 6, 9] },\n    { label: 'Target', values: [7, 8, 8, 7, 8] },\n  ]}\n/>` },
  { id: 'heatmap-chart', title: 'Heatmap', group: 'Data display', summary: 'Heatmap of values across two categorical axes.', importPath: '@tiag0ss/tsui', importNames: ['HeatmapChart'], usage: `<HeatmapChart\n  data={[\n    { x: 'Mon', y: 'Open', value: 4 },\n    { x: 'Tue', y: 'Open', value: 7 },\n    { x: 'Wed', y: 'Open', value: 3 },\n    { x: 'Mon', y: 'Closed', value: 2 },\n    { x: 'Tue', y: 'Closed', value: 5 },\n    { x: 'Wed', y: 'Closed', value: 6 },\n  ]}\n/>` },
  { id: 'gauge-chart', title: 'Gauge', group: 'Data display', summary: 'Semicircle gauge for a single value.', importPath: '@tiag0ss/tsui', importNames: ['GaugeChart'], usage: `<GaugeChart value={72} label="Coverage" />` },

  { id: 'input-mask', title: 'Input mask', group: 'Inputs', summary: 'Text field that keeps a fixed pattern such as a date or phone number.', importPath: '@tiag0ss/tsui', importNames: ['InputMask'], usage: `<InputMask mask="99/99/9999" value={value} onChange={setValue} placeholder="__/__/____" />`, props: [{ name: 'mask', type: 'string', description: '9 digit, a letter, * alphanumeric. Other characters are literals.' }, { name: 'value', type: 'string', description: 'Unmasked value by default.' }, { name: 'onChange', type: '(value: string, masked: string) => void', description: 'Called with the unmasked and masked strings.' }] },
  { id: 'input-otp', title: 'Input OTP', group: 'Inputs', summary: 'One-time code field with one cell per digit.', importPath: '@tiag0ss/tsui', importNames: ['InputOtp'], usage: `const [code, setCode] = useState('');\n<InputOtp value={code} onChange={setCode} />` },
  { id: 'knob', title: 'Knob', group: 'Inputs', summary: 'Circular numeric selector.', importPath: '@tiag0ss/tsui', importNames: ['Knob'], usage: `const [value, setValue] = useState(42);\n<Knob value={value} onChange={setValue} />` },
  { id: 'float-label', title: 'Float label', group: 'Inputs', summary: 'Label that sits in the field and moves above the typed text when the field is focused or filled.', importPath: '@tiag0ss/tsui', importNames: ['FloatLabel', 'IftaLabel'], usage: `<FloatLabel label="Username" htmlFor="float-user">\n  <TextBox id="float-user" placeholder=" " value={user} onChange={(event) => setUser(event.target.value)} />\n</FloatLabel>\n<IftaLabel label="Email" htmlFor="ifta-email">\n  <TextBox id="ifta-email" defaultValue="ada@example.com" />\n</IftaLabel>`, props: [{ name: 'label', type: 'ReactNode', description: 'Floating label text.' }, { name: 'htmlFor', type: 'string', description: 'Id of the nested field.' }, { name: 'variant', type: "'over' | 'in' | 'on'", defaultValue: "'over'", description: 'over floats inside the field, in stays inset, on sits on the border.' }, { name: 'children', type: 'ReactNode', description: 'The field. Give TextBox placeholder=" " so the empty state can be detected.' }], notes: ['Keep a placeholder on the field. The label moves up and the field gains top padding so it does not cover the value.'] },
  { id: 'key-filter', title: 'Key filter', group: 'Inputs', summary: 'Blocks keystrokes that do not match a pattern.', importPath: '@tiag0ss/tsui', importNames: ['useKeyFilter'], usage: `const digits = useKeyFilter('int');\n<TextBox {...digits} placeholder="Digits only" />`, props: [{ name: 'pattern', type: 'KeyFilterPattern', description: 'Preset or regular expression of allowed characters, such as int, num, or alpha.' }] },
  { id: 'input-group', title: 'Input group', group: 'Inputs', summary: 'Input with leading or trailing addons.', importPath: '@tiag0ss/tsui', importNames: ['InputGroup', 'InputGroupAddon'], usage: `<InputGroup>\n  <InputGroupAddon>https://</InputGroupAddon>\n  <TextBox placeholder="website" />\n  <InputGroupAddon>.com</InputGroupAddon>\n</InputGroup>` },
  { id: 'listbox', title: 'Listbox', group: 'Inputs', summary: 'Always-visible single or multiple selection list.', importPath: '@tiag0ss/tsui', importNames: ['Listbox'], usage: `const [city, setCity] = useState('lis');\n<Listbox\n  filter\n  options={[\n    { value: 'lis', label: 'Lisbon' },\n    { value: 'opo', label: 'Porto' },\n    { value: 'far', label: 'Faro' },\n  ]}\n  value={city}\n  onChange={setCity}\n/>` },
  { id: 'multi-date-picker', title: 'Multi date picker', group: 'Inputs', summary: 'Pick several separate ISO dates in one field.', importPath: '@tiag0ss/tsui', importNames: ['MultiDatePicker'], usage: `const [dates, setDates] = useState(['2026-12-20']);\n<MultiDatePicker values={dates} onChange={setDates} />` },

  { id: 'data-view', title: 'Data view', group: 'Data display', summary: 'Same collection in list or grid layout, with pagination.', importPath: '@tiag0ss/tsui', importNames: ['DataView'], usage: `<DataView\n  items={[\n    { id: '1', name: 'Docs', role: 'Library' },\n    { id: '2', name: 'Boards', role: 'Kanban' },\n    { id: '3', name: 'Gantt', role: 'Plan' },\n    { id: '4', name: 'Theme', role: 'Tokens' },\n  ]}\n  pageSize={3}\n  renderItem={(item, layout) => (\n    <Card>\n      <strong>{item.name}</strong>\n      <p>{layout === 'grid' ? item.role : \`\${item.role} surface\`}</p>\n    </Card>\n  )}\n/>` },
  { id: 'order-list', title: 'Order list', group: 'Data display', summary: 'Reorder items with buttons or drag and drop.', importPath: '@tiag0ss/tsui', importNames: ['OrderList'], usage: `<OrderList\n  items={[\n    { id: '1', label: 'Inbox' },\n    { id: '2', label: 'Archive' },\n    { id: '3', label: 'Drafts' },\n  ]}\n  onChange={setItems}\n/>` },
  { id: 'organization-chart', title: 'Organization chart', group: 'Data display', summary: 'Hierarchical chart with selection and collapse.', importPath: '@tiag0ss/tsui', importNames: ['OrganizationChart'], usage: `<OrganizationChart\n  selectedId={id}\n  onSelect={setId}\n  nodes={[{\n    id: 'ceo',\n    label: 'Ada Lovelace',\n    title: 'Chief Executive',\n    children: [\n      {\n        id: 'eng',\n        label: 'Alan Turing',\n        title: 'Engineering',\n        children: [\n          { id: 'fe', label: 'Grace Hopper', title: 'Frontend' },\n          { id: 'be', label: 'Ken Thompson', title: 'Backend' },\n          { id: 'qa', label: 'Margaret Hamilton', title: 'Quality' },\n        ],\n      },\n      {\n        id: 'des',\n        label: 'Susan Kare',\n        title: 'Design',\n        children: [{ id: 'ux', label: 'Don Norman', title: 'Research' }],\n      },\n      { id: 'ops', label: 'Radia Perlman', title: 'Operations' },\n    ],\n  }]}\n/>`, props: [{ name: 'nodes', type: 'OrgNode[]', description: 'Tree of people or roles. Each node has id, label, optional title, and children.' }, { name: 'selectedId', type: 'string', description: 'Currently selected node.' }, { name: 'onSelect', type: '(id: string) => void', description: 'Called when a card is clicked.' }], notes: ['Connectors follow the tree. Collapse a branch with the control under a parent card.'] },
  { id: 'meter-group', title: 'Meter group', group: 'Data display', summary: 'Several measurements on one track.', importPath: '@tiag0ss/tsui', importNames: ['MeterGroup'], usage: `<MeterGroup\n  items={[\n    { label: 'Apps', value: 24, color: '#0d9488' },\n    { label: 'Media', value: 18, color: '#2563eb' },\n    { label: 'System', value: 12, color: '#d97706' },\n  ]}\n/>` },
  { id: 'inplace', title: 'Inplace', group: 'Data display', summary: 'Shows a value and switches to edit on click.', importPath: '@tiag0ss/tsui', importNames: ['Inplace'], usage: `const [name, setName] = useState('Ada Lovelace');\n<Inplace display={name}>\n  <TextBox value={name} onChange={(event) => setName(event.target.value)} />\n</Inplace>`, notes: ['Click the value to edit. Click outside, Escape, or Enter returns to the display.'] },
  { id: 'terminal', title: 'Terminal', group: 'Data display', summary: 'Command log with prompt, history, and responses.', importPath: '@tiag0ss/tsui', importNames: ['Terminal'], usage: `<Terminal onCommand={(command) => (command === 'help' ? 'Commands: help, ping' : command === 'ping' ? 'pong' : \`Unknown: \${command}\`)} />` },

  { id: 'scroll-area', title: 'Scroll area', group: 'Layout', summary: 'Scrollable region with a thin themed scrollbar.', importPath: '@tiag0ss/tsui', importNames: ['ScrollArea'], usage: `<ScrollArea height={140}>\n  {Array.from({ length: 12 }, (_, index) => (\n    <p key={index}>Scrollable row {index + 1}</p>\n  ))}\n</ScrollArea>` },
  { id: 'animate-on-scroll', title: 'Animate on scroll', group: 'Layout', summary: 'Fades or rises content when it enters the viewport.', importPath: '@tiag0ss/tsui', importNames: ['AnimateOnScroll'], usage: `<ScrollArea height={220}>\n  <p>Scroll to reveal the cards.</p>\n  <div style={{ height: 180 }} />\n  <AnimateOnScroll>\n    <Card>This card rises into view.</Card>\n  </AnimateOnScroll>\n  <div style={{ height: 80 }} />\n  <AnimateOnScroll animation="fade">\n    <Card>This card fades in and stays visible.</Card>\n  </AnimateOnScroll>\n</ScrollArea>`, notes: ['The animation runs once when the content enters the nearest scroll area or the viewport.', 'Set once={false} to hide the content again after it leaves.'] },

  { id: 'compare', title: 'Compare', group: 'Data display', summary: 'Compare two images with a slider.', importPath: '@tiag0ss/tsui', importNames: ['Compare'], usage: `<Compare\n  before="https://picsum.photos/id/1015/800/360"\n  after="https://picsum.photos/id/1015/800/360"\n  beforeAlt="Colour photograph"\n  afterAlt="Black and white photograph"\n  afterStyle={{ filter: 'grayscale(1) contrast(1.08)' }}\n/>`, notes: ['Use the same scene for before and after so the slider reveals a real difference.'] },
  { id: 'focus-trap', title: 'Focus trap', group: 'Overlays', summary: 'Keeps Tab focus inside a region.', importPath: '@tiag0ss/tsui', importNames: ['FocusTrap'], usage: `<FocusTrap>\n  <TextBox placeholder="Name" />\n  <Button>Save</Button>\n</FocusTrap>` },
  { id: 'overlay-manager', title: 'Overlay manager', group: 'Overlays', summary: 'Open overlays imperatively from anywhere.', importPath: '@tiag0ss/tsui', importNames: ['createOverlayManager'], usage: `const dialog = createOverlayManager(({ title, onClose }) => (\n  <Modal open title={title} onClose={onClose}>Overlay opened from anywhere.</Modal>\n));\n\n<Button onClick={() => dialog.open({ title: 'Saved' })}>Open overlay</Button>\n<dialog.Viewport />`, props: [{ name: 'render', type: '(props) => ReactNode', description: 'Renders the overlay. Receives open, onClose, and the props passed to open().' }, { name: 'open', type: '(props, id?) => string', description: 'Opens an overlay and returns its id.' }, { name: 'close', type: '(id: string) => void', description: 'Closes one overlay.' }, { name: 'Viewport', type: 'component', description: 'Mount this once to render the open overlays.' }] },
];

for (const entry of CATALOG) {
  if (entry.index) continue;
  const names = entry.importNames ?? [];
  const generated = GENERATED_PROPS[names[0] ?? ''] ?? [];
  if (!generated.length) continue;
  if (!entry.props?.length) {
    entry.props = generated;
    continue;
  }
  const seen = new Set(entry.props.map((prop) => prop.name));
  for (const prop of generated) {
    if (seen.has(prop.name)) continue;
    entry.props.push(prop);
    seen.add(prop.name);
  }
}

export const CATALOG_BY_ID = Object.fromEntries(CATALOG.map((entry) => [entry.id, entry])) as Record<string, DocEntry>;

const UNSORTED_GROUPS = new Set(['Getting started', 'Theme', 'Icons', 'Content']);

function sortPages(items: DocEntry[]) {
  return [...items].sort((a, b) => a.title.localeCompare(b.title, 'en'));
}

export function pagesInGroup(group: string) {
  const pages = CATALOG.filter((entry) => entry.group === group && !entry.index && !entry.hidden);
  return UNSORTED_GROUPS.has(group) ? pages : sortPages(pages);
}

export function catalogGroups() {
  return DOC_GROUPS.map((group) => {
    const items = CATALOG.filter((entry) => entry.group === group && !entry.hidden);
    if (UNSORTED_GROUPS.has(group)) return { group, items };
    const index = items.filter((entry) => entry.index);
    return { group, items: [...index, ...sortPages(items.filter((entry) => !entry.index))] };
  }).filter((section) => section.items.length > 0);
}

export function firstPageInGroup(group: string): DocEntry | undefined {
  return pagesInGroup(group)[0] ?? CATALOG.find((entry) => entry.group === group);
}
