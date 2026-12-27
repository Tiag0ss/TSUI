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
  'Templates',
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
    id: 'templates',
    title: 'Templates',
    group: 'Templates',
    index: true,
    summary: 'Standalone apps built with TSUI. Open a template in a new window.',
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
    usage: `const [query, setQuery] = useState('');
const [copied, setCopied] = useState('');
const needle = query.trim().toLowerCase();
const groups = ICON_GROUPS.map((group) => ({
  ...group,
  names: group.names.filter((name) => !needle || name.includes(needle) || group.title.toLowerCase().includes(needle)),
})).filter((group) => group.names.length);
<TextBox value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search icons" aria-label="Search icons" />
{copied ? <span>Copied {copied}</span> : null}
{groups.length ? groups.map((group) => (
  <section key={group.id}>
    <h4>{group.title}</h4>
    {group.names.map((name) => (
      <button
        key={name}
        type="button"
        title={\`Copy \${name}\`}
        onClick={() => {
          void navigator.clipboard?.writeText(name);
          setCopied(name);
        }}
      >
        <Icon name={name} size={22} />
        <span>{name}</span>
      </button>
    ))}
  </section>
)) : <p>No icons match that search.</p>}`,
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
    usage: `const [loading, setLoading] = useState(false);
<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>
<Button size="sm">Small</Button>
<Button
  loading={loading}
  onClick={() => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1200);
  }}
>
  Save
</Button>`,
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
    importNames: ['IconButton', 'Icon'],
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
    importNames: ['Fab', 'useToast'],
    usage: `const { showToast } = useToast();
<div>
  <strong>Inbox</strong>
  <p>The floating action button stays over the content for the primary create action.</p>
  <Fab anchor="end" label="Create" onClick={() => showToast({ message: 'Create action' })} />
</div>
<Fab variant="extended" label="New message" onClick={() => showToast({ message: 'New message' })} />`,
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
    importNames: ['SpeedDial', 'Icon', 'useToast'],
    usage: `const { showToast } = useToast();
<div>
  <strong>Workspace</strong>
  <p>Open the dial to reveal related actions above the floating button.</p>
  <SpeedDial
    anchor="end"
    actions={[
      { id: 'note', label: 'Note', icon: <Icon name="square-pen" size={16} />, onClick: () => showToast({ message: 'Note' }) },
      { id: 'task', label: 'Task', icon: <Icon name="check" size={16} />, onClick: () => showToast({ message: 'Task' }) },
      { id: 'file', label: 'File', icon: <Icon name="file" size={16} />, onClick: () => showToast({ message: 'File' }) },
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
    usage: `const [password, setPassword] = useState('');
<PasswordInput value={password} onChange={(event) => setPassword(event.target.value)} />`,
    props: [
      { name: 'preventAutofill', type: 'boolean', defaultValue: 'false', description: 'Keeps the field read-only until focus to reduce autofill.' },
      { name: 'showLabel', type: 'string', defaultValue: "'Show password'", description: 'Accessible name of the reveal button while the value is hidden.' },
      { name: 'hideLabel', type: 'string', defaultValue: "'Hide password'", description: 'Accessible name of the reveal button while the value is visible.' },
    ],
    notes: ['The password stays on the input property. It is not written to the HTML value attribute.'],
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
      { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables the field and the step buttons.' },
      { name: 'id', type: 'string', description: 'Element id. Uses the parent Field id when omitted.' },
      { name: 'decreaseLabel', type: 'string', defaultValue: "'Decrease'", description: 'Accessible name of the decrement button.' },
      { name: 'increaseLabel', type: 'string', defaultValue: "'Increase'", description: 'Accessible name of the increment button.' },
    ],
  },
  {
    id: 'field',
    title: 'Field',
    group: 'Inputs',
    summary: 'Label, control, hint, and error wrapper for form fields.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Field', 'TextBox', 'useFieldControl'],
    usage: `<Field label="Full name" htmlFor="doc-name" required hint="Shown on comments and assignments.">
  <TextBox id="doc-name" defaultValue="Ada Lovelace" />
</Field>`,
    props: [
      { name: 'label', type: 'ReactNode', description: 'Field label.' },
      { name: 'htmlFor', type: 'string', description: 'Associates the label with a control id. Generated when omitted.' },
      { name: 'required', type: 'boolean', description: 'Shows a required marker.' },
      { name: 'hint', type: 'ReactNode', description: 'Helper text, hidden when error is set. Linked with aria-describedby.' },
      { name: 'error', type: 'ReactNode', description: 'Validation message. Marks the control invalid and announces the text.' },
      { name: 'children', type: 'ReactNode', description: 'The labelled control. Nested fields can read id, describedBy, and invalid with useFieldControl.' },
    ],
    notes: [
      'Field generates an id when htmlFor is omitted and passes it to TextBox, Select, and the other labelled controls.',
      'Controls can read the generated id, describedBy, and invalid flag with useFieldControl.',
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
    usage: `const [plan, setPlan] = useState('team');
<RadioGroup
  name="doc-plan"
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
    usage: `const [digest, setDigest] = useState(false);
<Switch label="Weekly digest" checked={digest} onChange={(event) => setDigest(event.target.checked)} />`,
    props: [
      { name: 'label', type: 'ReactNode', description: 'Visible label.' },
      { name: 'checked', type: 'boolean', description: 'Controlled state.' },
    ],
  },
  {
    id: 'select',
    title: 'Select',
    group: 'Inputs',
    summary: 'Searchable select. Use editable for typed suggestions, or inline for an always-visible list.',
    importPath: '@tiag0ss/tsui',
    importNames: ['SearchableSelect'],
    keywords: ['autocomplete', 'listbox', 'combobox'],
    usage: `const [role, setRole] = useState('editor');
const [query, setQuery] = useState('');
const [city, setCity] = useState('lis');
const [cities, setCities] = useState(['lis']);
<SearchableSelect
  value={role}
  onChange={setRole}
  options={[
    { value: 'admin', label: 'Admin', subtitle: 'Full access' },
    { value: 'editor', label: 'Editor', subtitle: 'Can publish' },
    { value: 'viewer', label: 'Viewer', subtitle: 'Read only' },
  ]}
/>
<SearchableSelect
  editable
  freeSolo
  value={query}
  onChange={setQuery}
  options={[
    { value: 'table', label: 'Table' },
    { value: 'chip', label: 'Chip' },
    { value: 'stepper', label: 'Stepper' },
  ]}
/>
<SearchableSelect
  inline
  filter
  value={city}
  onChange={setCity}
  options={[
    { value: 'lis', label: 'Lisbon' },
    { value: 'opo', label: 'Porto' },
    { value: 'far', label: 'Faro' },
  ]}
/>
<SearchableSelect
  inline
  multiple
  value={cities}
  onChange={setCities}
  options={[
    { value: 'lis', label: 'Lisbon' },
    { value: 'opo', label: 'Porto' },
    { value: 'far', label: 'Faro' },
  ]}
/>`,
    props: [
      { name: 'value', type: "T | '' | T[]", description: 'Selected value. Empty is an empty string. Use an array when inline and multiple. T keeps the original string or number type.' },
      { name: 'onChange', type: '((value: T | \'\') => void) | ((value: T[]) => void)', description: 'Called with the selected value. Multiple inline lists receive T[].' },
      { name: 'options', type: 'SelectOption[]', description: 'Options with value, label, group, subtitle, and optional disabled. value may be a string or a number.' },
      { name: 'placeholder', type: 'string', defaultValue: "'Select'", description: 'Empty trigger text.' },
      { name: 'emptyText', type: 'string', defaultValue: "'None'", description: 'Label of the empty option in the closed list.' },
      { name: 'disabled', type: 'boolean', description: 'Disables the control.' },
      { name: 'autoSelectSingleOption', type: 'boolean', defaultValue: 'false', description: 'Selects the only option automatically.' },
      { name: 'editable', type: 'boolean', description: 'Typed field with a suggestion list.' },
      { name: 'freeSolo', type: 'boolean', description: 'With editable, keeps arbitrary text. Picking a suggestion writes the label.' },
      { name: 'inline', type: 'boolean', description: 'Shows the option list without a trigger.' },
      { name: 'multiple', type: 'boolean', description: 'With inline, lets the user select several values.' },
      { name: 'filter', type: 'boolean', description: 'With inline, shows a filter field above the list.' },
      { name: 'labels', type: 'SelectLabels', description: 'Optional placeholder, empty, search, noResults, and filter strings.' },
    ],
    notes: [
      'editable keeps the free-text value model. inline is the always-visible list, including multiple selection.',
      'Option values keep their original string or number type. Arrow keys, Home, End, Enter, and Escape operate the closed list.',
    ],
  },
  {
    id: 'multi-select',
    title: 'Multi select',
    group: 'Inputs',
    summary: 'Searchable multi select that shows selected values as chips. Can create new options.',
    importPath: '@tiag0ss/tsui',
    importNames: ['SearchableMultiSelect'],
    usage: `const [tags, setTags] = useState<Array<string | number>>(['ui', 'docs']);
const [options, setOptions] = useState([
  { value: 'ui', label: 'UI' },
  { value: 'docs', label: 'Docs' },
  { value: 'infra', label: 'Infra' },
]);
<SearchableMultiSelect
  values={tags}
  onChange={setTags}
  allowCreate
  onCreateOption={(label) => {
    const value = label.toLowerCase().replace(/\\s+/g, '-');
    setOptions((current) => (current.some((option) => option.value === value) ? current : [...current, { value, label }]));
    setTags((current) => (current.includes(value) ? current : [...current, value]));
  }}
  options={options}
/>`,
    props: [
      { name: 'values', type: 'Array<string | number>', description: 'Selected values.' },
      { name: 'onChange', type: '(values: Array<string | number>) => void', description: 'Called with the next selection.' },
      { name: 'options', type: 'SelectOption[]', description: 'Available options.' },
      { name: 'placeholder', type: 'string', defaultValue: "'Select'", description: 'Empty trigger text.' },
      { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Disables the control.' },
      { name: 'allowCreate', type: 'boolean', defaultValue: 'false', description: 'Lets the user add a missing option.' },
      { name: 'createLabel', type: 'string', defaultValue: "'Add'", description: 'Prefix shown on the create action.' },
      { name: 'onCreateOption', type: '(inputValue: string) => void', description: 'Called when a new option is created.' },
      { name: 'labels', type: 'SelectLabels & { create?: string }', description: 'Optional placeholder, search, noResults, and create strings.' },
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
    usage: `const [align, setAlign] = useState<string | string[]>('left');
const [marks, setMarks] = useState<string | string[]>(['bold']);
<ToggleButtonGroup value={align} onChange={setAlign}>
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
      { name: 'onChange', type: '(value: string | string[]) => void', description: 'Called with the next selection.' },
    ],
  },
  {
    id: 'chip',
    title: 'Chip',
    group: 'Inputs',
    summary: 'Compact label that can be selected, clicked, or deleted.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Chip'],
    usage: `const [chips, setChips] = useState(['UI', 'Docs', 'Infra']);
{chips.map((chip) => (
  <Chip key={chip} label={chip} onDelete={() => setChips((current) => current.filter((item) => item !== chip))} />
))}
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
    usage: `const [transfer, setTransfer] = useState({
  left: [
    { id: 'a', label: 'Alpha' },
    { id: 'b', label: 'Beta' },
  ],
  right: [{ id: 'c', label: 'Gamma' }],
});
<TransferList left={transfer.left} right={transfer.right} onChange={setTransfer} />`,
    notes: ['Click an item or drag it to the other list. Move all and Remove all move every item.'],
    props: [
      { name: 'left', type: 'TransferItem[]', description: 'Available items.' },
      { name: 'right', type: 'TransferItem[]', description: 'Selected items.' },
      { name: 'leftTitle', type: 'string', defaultValue: "'Available'", description: 'Heading of the left list.' },
      { name: 'rightTitle', type: 'string', defaultValue: "'Selected'", description: 'Heading of the right list.' },
      { name: 'onChange', type: '(next: { left: TransferItem[]; right: TransferItem[] }) => void', description: 'Called with the next left/right lists.' },
    ],
  },
  {
    id: 'date-picker',
    title: 'Date picker',
    group: 'Inputs',
    summary: 'Date control. Default is a field with a calendar popover. Dates are ISO strings.',
    importPath: '@tiag0ss/tsui',
    importNames: ['DatePicker'],
    keywords: ['calendar', 'date field'],
    usage: `const [date, setDate] = useState('2026-12-19');
<DatePicker value={date} onChange={setDate} />
<DatePicker variant="field" value={date} onChange={setDate} />
<DatePicker variant="calendar" value={date} onChange={setDate} />
<p>{date || 'Incomplete'}</p>`,
    props: [
      { name: 'value', type: 'string', description: 'ISO date, for example 2026-12-19.' },
      { name: 'onChange', type: '(value: string) => void', description: 'Called with the next ISO date.' },
      { name: 'min', type: 'string', description: 'Earliest selectable date.' },
      { name: 'max', type: 'string', description: 'Latest selectable date.' },
      { name: 'placeholder', type: 'string', defaultValue: "'Select date'", description: 'Empty field hint for the popover variant.' },
      { name: 'variant', type: "'popover' | 'field' | 'calendar'", defaultValue: "'popover'", description: 'popover opens a calendar, field is keyboard sections, calendar is the month grid.' },
      { name: 'disabled', type: 'boolean', description: 'Disables the field variants.' },
      { name: 'id', type: 'string', description: 'Element id. Uses the parent Field id when omitted.' },
      { name: 'invalid', type: 'boolean', description: 'Marks the field invalid. Also set by a parent Field error.' },
      { name: 'labels', type: 'DatePickerLabels', description: 'Optional weekday, month navigation, preset, and range strings.' },
    ],
    notes: ['Arrow keys move between field sections and change the active value.', 'Date time picker, Date range picker, and Multi date picker stay separate.'],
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
      { name: 'onChange', type: '(event: ChangeEvent<HTMLInputElement>) => void', description: 'Native change handler.' },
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
    summary: 'Initials avatar, with an optional image or a stable hue from a user id.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Avatar'],
    usage: `<Avatar name="Ada Lovelace" />
<Avatar name="Grace Hopper" size="lg" />
<Avatar userId="ada" name="Ada Lovelace" />`,
    props: [
      { name: 'name', type: 'string', description: 'Display name used for initials.' },
      { name: 'userId', type: 'string | number', description: 'Optional stable hue seed. Falls back to name.' },
      { name: 'src', type: 'string', description: 'Optional image URL.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", description: 'Avatar size.' },
    ],
    keywords: ['user avatar', 'userId'],
    notes: ['Avatar badge and Avatar group have their own pages.', 'Pass userId when the colour should stay stable if the display name changes.'],
  },
  {
    id: 'list',
    title: 'List',
    group: 'Data display',
    summary: 'Vertical list with static items and selectable buttons.',
    importPath: '@tiag0ss/tsui',
    importNames: ['List', 'ListItem', 'ListItemButton', 'Avatar'],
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
    summary: 'Sortable table. Add searchable, pageSize, groupBy, or tree props to turn on the grid tools. Density and column visibility are optional.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Table'],
    keywords: ['data grid', 'datagrid'],
    usage: `const people = [
  { id: '1', name: 'Ada Lovelace', role: 'Editor', score: 96 },
  { id: '2', name: 'Grace Hopper', role: 'Admin', score: 91 },
  { id: '3', name: 'Alan Turing', role: 'Viewer', score: 88 },
  { id: '4', name: 'Katherine Johnson', role: 'Editor', score: 94 },
  { id: '5', name: 'Margaret Hamilton', role: 'Admin', score: 97 },
  { id: '6', name: 'Radia Perlman', role: 'Editor', score: 90 },
  { id: '7', name: 'Barbara Liskov', role: 'Viewer', score: 86 },
  { id: '8', name: 'Donald Knuth', role: 'Admin', score: 99 },
];
const columns = [
  { id: 'name', header: 'Name', accessor: (row) => row.name, sortValue: (row) => row.name, editable: true, editValue: (row) => row.name },
  { id: 'role', header: 'Role', accessor: (row) => row.role, sortValue: (row) => row.role },
  { id: 'score', header: 'Score', accessor: (row) => row.score, sortValue: (row) => row.score, align: 'right', editable: true, editValue: (row) => String(row.score) },
];
const [rows, setRows] = useState(people);
const [teams, setTeams] = useState([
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
]);
<Table columns={columns} rows={people} selectable growing growStep={4} densityControl columnPicker persistKey="docs-table" />
<Table
  columns={[
    { ...columns[0], pin: 'left', width: '12rem', sortValue: (row) => row.name },
    { ...columns[1], sortValue: (row) => row.role },
    { ...columns[2], sortValue: (row) => row.score },
  ]}
  rows={rows}
  searchable
  getSearchText={(row) => \`\${row.name} \${row.role}\`}
  groupBy={(row) => row.role}
  aggregations={{ score: 'avg' }}
  onRowsChange={setRows}
  persistKey="docs-table-grid"
/>
<Table
  columns={[
    { id: 'name', header: 'Name', accessor: (row) => row.name, pin: 'left', width: '14rem', editable: true, editValue: (row) => row.name },
    { id: 'role', header: 'Role', accessor: (row) => row.role },
    { id: 'score', header: 'Score', accessor: (row) => row.score, align: 'right', sortValue: (row) => row.score },
  ]}
  rows={teams}
  searchable
  getChildren={(row) => row.children}
  defaultExpandedIds={['eng']}
  getSearchText={(row) => \`\${row.name} \${row.role}\`}
  aggregations={{ score: 'sum' }}
  onRowsChange={setTeams}
  persistKey="docs-table-tree"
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
      { name: 'searchable', type: 'boolean', description: 'Turns on grid tools and shows the search field.' },
      { name: 'pageSize', type: 'number', defaultValue: '8', description: 'Rows per page in grid mode.' },
      { name: 'getSearchText', type: '(row: T) => string', description: 'Search haystack for a row.' },
      { name: 'groupBy', type: '(row: T) => string', description: 'Groups rows under a shared label.' },
      { name: 'getChildren', type: '(row: T) => T[] | undefined', description: 'Turns the grid into tree data. Grouping is ignored while this is set.' },
      { name: 'aggregations', type: "Partial<Record<string, 'sum' | 'avg' | 'min' | 'max' | 'count'>>", description: 'Footer totals for numeric columns.' },
      { name: 'defaultExpandedIds', type: 'string[]', description: 'Tree rows expanded on first render.' },
      { name: 'onRowsChange', type: '(rows: T[]) => void', description: 'Called after an inline cell edit in grid mode.' },
      { name: 'exportable', type: 'boolean', defaultValue: 'true', description: 'In grid mode, shows Export and downloads the filtered rows as CSV.' },
      { name: 'density', type: "'compact' | 'comfy'", defaultValue: "'comfy'", description: 'Row density. compact tightens padding; comfy is the default.' },
      { name: 'densityControl', type: 'boolean', description: 'Shows the Comfy and Compact toggle. Grid mode turns this on by default.' },
      { name: 'columnPicker', type: 'boolean', description: 'Shows the column visibility menu. Optional on a simple table; grid mode turns this on by default.' },
      { name: 'hiddenColumnIds', type: 'string[]', description: 'Controlled hidden column ids. At least one column stays visible.' },
      { name: 'hideable', type: 'boolean', description: 'On a column, set false to keep it visible in the picker.' },
      { name: 'persistKey', type: 'string', description: 'Restores hidden columns, order, pins, widths, density, and sort from localStorage.' },
      { name: 'preferences', type: 'TablePreferences', description: 'Controlled table preferences. Pair with onPreferencesChange.' },
      { name: 'onPreferencesChange', type: '(preferences: TablePreferences) => void', description: 'Called when hidden columns, order, pins, widths, density, or sort change.' },
      { name: 'defaultHiddenColumnIds', type: 'string[]', description: 'Initially hidden column ids when preferences are uncontrolled.' },
      { name: 'defaultPreferences', type: 'TablePreferences', description: 'Initial uncontrolled table preferences.' },
      { name: 'emptyMessage', type: 'ReactNode', description: 'Shown when there are no rows. Falls back to labels.empty.' },
      { name: 'labels', type: 'TableLabels', description: 'Optional strings for columns, density, search, export, empty rows, selection, resize, and pagination.' },
      { name: 'onCellChange', type: '(row: T, columnId: string, value: string) => void', description: 'Called after an inline cell edit on a simple table.' },
      { name: 'growStep', type: 'number', description: 'How many extra rows More reveals when growing is set.' },
      { name: 'height', type: 'number', description: 'Viewport height in pixels when virtualize is set.' },
      { name: 'rowHeight', type: 'number', description: 'Estimated row height used by virtualize.' },
      { name: 'getRowMeta', type: '(row: T) => TableRowMeta | undefined', description: 'Optional row metadata such as disabled or class names.' },
      { name: 'footer', type: 'Partial<Record<string, ReactNode>>', description: 'Footer cells keyed by column id.' },
      { name: 'isRowSelectable', type: '(row: T) => boolean', description: 'When selectable, skips rows that return false.' },
      { name: 'onColumnResize', type: '(columnId: string, width: number) => void', description: 'Called after a column is resized.' },
      { name: 'defaultDensity', type: "'compact' | 'comfy'", description: 'Initial density when density is uncontrolled.' },
      { name: 'onDensityChange', type: "(density: 'compact' | 'comfy') => void", description: 'Called when density changes.' },
      { name: 'onHiddenColumnIdsChange', type: '(ids: string[]) => void', description: 'Called when the hidden column list changes.' },
      { name: 'searchPlaceholder', type: 'string', description: 'Placeholder of the grid search field.' },
    ],
    notes: [
      'Grid mode starts when searchable, pageSize, groupBy, getChildren, aggregations, exportable, onRowsChange, defaultExpandedIds, or getSearchText is set.',
      'Comfy and Compact change row padding. On a simple table, pass densityControl to show the toggle.',
      'columnPicker hides and shows columns by id. The last visible column stays on. Grid mode already includes Columns, with pin and reorder.',
      'Drag a column edge to resize, or focus the resize handle and use the arrow keys. Use the arrow buttons in the Columns menu to reorder, and the pin button to freeze a column.',
      'persistKey restores those view preferences after reload. Search, page, and row selection stay in the current session.',
    ],
  },
  {
    id: 'tree-view',
    title: 'Tree view',
    group: 'Data display',
    summary: 'Expandable hierarchy with folders, files, and selection.',
    importPath: '@tiag0ss/tsui',
    importNames: ['TreeView'],
    usage: `const [selectedId, setSelectedId] = useState('readme');
<TreeView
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
      { name: 'collapseLabel', type: 'string', defaultValue: "'Collapse'", description: 'Accessible name of an expanded node toggle.' },
      { name: 'expandLabel', type: 'string', defaultValue: "'Expand'", description: 'Accessible name of a collapsed node toggle.' },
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
    importNames: ['ToastProvider', 'useToast', 'Button'],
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
    importNames: ['Tooltip', 'Button'],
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
  primaryAction={{ label: 'Create board', onClick: () => undefined }}
/>`,
    props: [
      { name: 'title', type: 'string', description: 'Heading.' },
      { name: 'message', type: 'string', description: 'Supporting copy.' },
      { name: 'primaryAction', type: '{ label: string; onClick: () => void }', description: 'Optional call to action.' },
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
    importNames: ['Sidebar', 'TextBox', 'Avatar'],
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
      <Avatar userId="tiago" name="Tiago" size="sm" />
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
    importNames: ['AppBar', 'Button'],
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
    { id: 'lib', label: 'Library', onClick: () => undefined },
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
    usage: `const [page, setPage] = useState(1);
<Pagination page={page} count={4} onChange={setPage} />`,
    props: [
      { name: 'page', type: 'number', description: 'Current page, 1-based.' },
      { name: 'count', type: 'number', description: 'Total pages.' },
      { name: 'onChange', type: '(page: number) => void', description: 'Called with the next page.' },
      { name: 'labels', type: 'PaginationLabels', description: 'Optional nav, previous, and next strings.' },
    ],
  },
  {
    id: 'stepper',
    title: 'Stepper',
    group: 'Navigation',
    summary: 'Progress indicator for multi-step flows. Wizard uses this for the step header.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Stepper'],
    usage: `const [step, setStep] = useState(1);
<Stepper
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
    summary: 'Tab list with matching TabPanel content. Tabs can also be links or disabled.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Tabs', 'TabPanel'],
    usage: `const [tab, setTab] = useState('one');
<Tabs
  value={tab}
  onChange={setTab}
  tabs={[
    { id: 'one', label: 'Overview' },
    { id: 'two', label: 'Activity' },
    { id: 'docs', label: 'Docs', href: '#/overview' },
  ]}
/>
<TabPanel value="one" active={tab}>Overview panel</TabPanel>
<TabPanel value="two" active={tab}>Activity panel</TabPanel>`,
    props: [
      { name: 'value', type: 'string', description: 'Active tab id.' },
      { name: 'tabs', type: 'Tab[]', description: 'Tab definitions with id, label, and optional href or disabled.' },
      { name: 'onChange', type: '(id: string) => void', description: 'Called with the next tab id.' },
    ],
    keywords: ['page tabs'],
    notes: ['A tab with href renders as a link. Disabled tabs stay visible and cannot be selected.'],
  },
  {
    id: 'bottom-navigation',
    title: 'Bottom navigation',
    group: 'Navigation',
    summary: 'Compact destination bar, typically for narrow layouts.',
    importPath: '@tiag0ss/tsui',
    importNames: ['BottomNavigation'],
    usage: `const [bottom, setBottom] = useState('home');
<BottomNavigation
  value={bottom}
  onChange={setBottom}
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
    importNames: ['DropdownMenu', 'useToast'],
    usage: `const { showToast } = useToast();
<DropdownMenu
  label="More actions"
  items={[
    { id: 'dup', label: 'Duplicate', onClick: () => showToast({ message: 'Duplicated' }) },
    {
      id: 'move',
      label: 'Move to',
      children: [
        { id: 'inbox', label: 'Inbox', onClick: () => showToast({ message: 'Moved to Inbox' }) },
        { id: 'later', label: 'Later', onClick: () => showToast({ message: 'Moved to Later' }) },
      ],
    },
    { id: 'sep', label: '', separator: true },
    { id: 'archive', label: 'Archive', onClick: () => showToast({ message: 'Archived' }) },
  ]}
/>`,
    props: [
      { name: 'label', type: 'ReactNode', description: 'Trigger label.' },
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
    importNames: ['Box', 'Stack', 'Container', 'Grid', 'GridItem', 'Masonry', 'Paper', 'Divider', 'Card'],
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
    importNames: ['PageStickyChrome', 'PageStickyActions', 'FilterToolbar', 'PageLoadingSkeleton', 'Checkbox', 'Button'],
    usage: `<FilterToolbar title="Saved filters" collapsible activeCount={1} defaultOpen>
  <Checkbox label="Assigned to me" defaultChecked />
</FilterToolbar>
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
    importNames: ['AuthShell', 'Field', 'TextBox', 'PasswordInput', 'Button', 'Banner', 'Stack'],
    usage: `const [step, setStep] = useState<'email' | 'password' | 'done'>('email');
const [email, setEmail] = useState('ada@example.com');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
const [loading, setLoading] = useState(false);
const title = step === 'done' ? 'Welcome back' : step === 'password' ? 'Enter password' : 'Sign in';
const description =
  step === 'done' ? \`Signed in as \${email}.\` : step === 'password' ? \`Continue as \${email}.\` : 'Use your workspace account.';
<AuthShell
  title={title}
  description={description}
  footer={step === 'done' ? undefined : 'Need an invite? Ask an admin.'}
>
  {step === 'email' ? (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!email.includes('@')) {
          setError('Enter a valid email.');
          return;
        }
        setError('');
        setStep('password');
      }}
    >
      <Stack gap={3}>
        <Field label="Email" htmlFor="auth-email" error={error || undefined}>
          <TextBox id="auth-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </Field>
        <Button type="submit">Continue</Button>
      </Stack>
    </form>
  ) : null}
  {step === 'password' ? (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!password) {
          setError('Enter your password.');
          return;
        }
        setError('');
        setLoading(true);
        window.setTimeout(() => {
          setLoading(false);
          setStep('done');
        }, 700);
      }}
    >
      <Stack gap={3}>
        <Field label="Password" htmlFor="auth-password" error={error || undefined} hint="Any password works in this demo.">
          <PasswordInput id="auth-password" value={password} onChange={(event) => setPassword(event.target.value)} />
        </Field>
        <Button type="submit" loading={loading}>Sign in</Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            setPassword('');
            setError('');
            setStep('email');
          }}
        >
          Use a different email
        </Button>
      </Stack>
    </form>
  ) : null}
  {step === 'done' ? (
    <Stack gap={3}>
      <Banner tone="success">You are signed in.</Banner>
      <Button
        variant="secondary"
        onClick={() => {
          setPassword('');
          setError('');
          setStep('email');
        }}
      >
        Start over
      </Button>
    </Stack>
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
    importNames: ['Modal', 'Button', 'Field', 'TextBox', 'useToast'],
    usage: `const [open, setOpen] = useState(false);
const { showToast } = useToast();
<Button onClick={() => setOpen(true)}>Open modal</Button>
<Modal
  open={open}
  title="Invite teammate"
  onClose={() => setOpen(false)}
  footer={
    <>
      <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
      <Button
        onClick={() => {
          setOpen(false);
          showToast({ message: 'Invite sent', tone: 'success' });
        }}
      >
        Send invite
      </Button>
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
      { name: 'closeLabel', type: 'string', defaultValue: "'Close'", description: 'Accessible name of the close button.' },
    ],
  },
  {
    id: 'prompt-modal',
    title: 'Prompt modal',
    group: 'Overlays',
    summary: 'Dialog that asks for a single text value.',
    importPath: '@tiag0ss/tsui',
    importNames: ['PromptModal', 'Button'],
    usage: `const [open, setOpen] = useState(false);
const [name, setName] = useState('Release checklist');
<Button onClick={() => setOpen(true)}>Rename view</Button>
<span>{name}</span>
<PromptModal
  open={open}
  title="Rename view"
  label="Name"
  initialValue={name}
  onCancel={() => setOpen(false)}
  onConfirm={(value) => {
    setName(value);
    setOpen(false);
  }}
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
    importNames: ['WhatsNewModal', 'Button'],
    usage: `const [open, setOpen] = useState(false);
<Button onClick={() => setOpen(true)}>What's new</Button>
<WhatsNewModal
  open={open}
  mode="full"
  currentVersion="0.1.0"
  onClose={() => setOpen(false)}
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
    importNames: ['Drawer', 'Button', 'CheckboxGroup', 'Checkbox', 'Stack'],
    usage: `const [open, setOpen] = useState(false);
<Button onClick={() => setOpen(true)}>Open drawer</Button>
<Drawer open={open} title="Filters" onClose={() => setOpen(false)}>
  <Stack gap={3}>
    <CheckboxGroup>
      <Checkbox label="Only my items" defaultChecked />
      <Checkbox label="Hide completed" />
    </CheckboxGroup>
    <Button onClick={() => setOpen(false)}>Apply</Button>
  </Stack>
</Drawer>`,
    props: [
      { name: 'open', type: 'boolean', description: 'Whether the drawer is open.' },
      { name: 'title', type: 'ReactNode', description: 'Drawer title. Used as the accessible name of the dialog.' },
      { name: 'side', type: "'left' | 'right'", defaultValue: "'right'", description: 'Edge the drawer opens from.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Drawer width.' },
      { name: 'children', type: 'ReactNode', description: 'Drawer body.' },
      { name: 'onClose', type: '() => void', description: 'Called on close, overlay click, or Escape.' },
      { name: 'closeLabel', type: 'string', defaultValue: "'Close'", description: 'Accessible name of the close button.' },
    ],
  },
  {
    id: 'popover',
    title: 'Popover',
    group: 'Overlays',
    summary: 'Anchored floating panel.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Popover', 'Button'],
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
    importNames: ['ImageLightbox', 'Button'],
    usage: `const [src, setSrc] = useState<string | null>(null);
<Button onClick={() => setSrc('https://picsum.photos/id/1015/1200/800')}>Open image</Button>
<ImageLightbox src={src} alt="River" onClose={() => setSrc(null)} />`,
    props: [
      { name: 'src', type: 'string | null', description: 'Image URL. Null keeps the lightbox closed.' },
      { name: 'alt', type: 'string', description: 'Accessible image name.' },
      { name: 'onClose', type: '() => void', description: 'Called on close or Escape.' },
      { name: 'closeLabel', type: 'string', defaultValue: "'Close'", description: 'Accessible name of the close button.' },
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
    importNames: ['Portal', 'Banner'],
    usage: `const [host, setHost] = useState<HTMLDivElement | null>(null);
<p>The paragraph below is rendered with Portal into this box.</p>
<div ref={setHost} />
{host ? (
  <Portal container={host}>
    <Banner tone="success">Mounted by Portal in this container.</Banner>
  </Portal>
) : null}`,
    props: [{ name: 'container', type: 'Element | DocumentFragment | null', description: 'Optional mount node. Defaults to document.body.' }],
  },
  {
    id: 'click-away',
    title: 'Click away',
    group: 'Utilities',
    summary: 'Calls a handler when the user clicks outside the wrapped content.',
    importPath: '@tiag0ss/tsui',
    importNames: ['ClickAwayListener', 'Button', 'Card'],
    usage: `const [open, setOpen] = useState(false);
<ClickAwayListener onClickAway={() => setOpen(false)}>
  <Button variant="secondary" onClick={() => setOpen(true)}>Open panel</Button>
  {open ? <Card>Click outside this panel to close it.</Card> : null}
</ClickAwayListener>`,
    props: [{ name: 'onClickAway', type: '(event: MouseEvent | TouchEvent) => void', description: 'Outside click handler.' }],
  },
  {
    id: 'backdrop',
    title: 'Backdrop',
    group: 'Utilities',
    summary: 'Full-screen dimmed layer behind overlays.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Backdrop', 'Button'],
    usage: `const [open, setOpen] = useState(false);
<Button onClick={() => setOpen(true)}>Show backdrop</Button>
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
    importNames: ['useMediaQuery', 'Banner'],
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
    importNames: ['NoSsr', 'Spinner', 'Banner'],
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
    usage: `const sample = \`---
title: Component gallery
status: draft
owner: Ada
---

# TSUI Markdown

A **GFM** preview with a [link](https://example.com) and \`inline code\`.

[[toc]]

## Callouts and tasks

> [!NOTE]
> Callouts render with the library chrome.

> [!WARNING]
> Keep uploads injectable through \`onUpload\`.

- [ ] Review tokens
- [x] Ship playground
- [ ] Publish later

## Math and diagram

$$E = mc^2$$

Inline math $a^2 + b^2 = c^2$.

\`\`\`ts
export function greet(name: string) {
  return \`Hello, \${name}\`;
}
\`\`\`

\`\`\`mermaid
graph TD
  Tokens --> Forms
  Forms --> Overlays
  Overlays --> Boards
\`\`\`

:::fold Notes
Folds keep long sections out of the way.
:::

| Surface | Status |
| --- | --- |
| Forms | Ready |
| Boards | Ready |

A footnote example.[^1]

[^1]: Footnotes stay in the preview.
\`;
const [markdown, setMarkdown] = useState(sample);
<MarkdownEditor
  value={markdown}
  onChange={setMarkdown}
  onUpload={async (file) => ({ url: URL.createObjectURL(file), name: file.name })}
/>`,
    props: [
      { name: 'value', type: 'string', description: 'Editor source.' },
      { name: 'onChange', type: '(value: string) => void', description: 'Called when the source changes.' },
      { name: 'onUpload', type: '(file: File) => Promise<{ url: string; name: string }>', description: 'Optional image upload. The library does not call application APIs.' },
      { name: 'defaultMode', type: "'edit' | 'split' | 'preview'", description: 'Initial editor mode.' },
      { name: 'labels', type: 'MarkdownEditorLabels', description: 'Optional edit, split, preview, image, and uploading strings.' },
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
    usage: `const sample = \`---
title: Component gallery
status: draft
owner: Ada
---

# TSUI Markdown

A **GFM** preview with a [link](https://example.com) and \`inline code\`.

[[toc]]

## Callouts and tasks

> [!NOTE]
> Callouts render with the library chrome.

> [!WARNING]
> Keep uploads injectable through \`onUpload\`.

- [ ] Review tokens
- [x] Ship playground
- [ ] Publish later

## Math and diagram

$$E = mc^2$$

Inline math $a^2 + b^2 = c^2$.

\`\`\`ts
export function greet(name: string) {
  return \`Hello, \${name}\`;
}
\`\`\`

\`\`\`mermaid
graph TD
  Tokens --> Forms
  Forms --> Overlays
  Overlays --> Boards
\`\`\`

:::fold Notes
Folds keep long sections out of the way.
:::

| Surface | Status |
| --- | --- |
| Forms | Ready |
| Boards | Ready |

A footnote example.[^1]

[^1]: Footnotes stay in the preview.
\`;
<MarkdownPreview markdown={sample} />`,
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
    importNames: ['KanbanBoard', 'useToast'],
    usage: `const { showToast } = useToast();
const [items, setItems] = useState([
  { id: '1', columnId: 'backlog', title: 'Audit tokens', subtitle: 'Light and dark', badge: 'design', meta: { owner: 'Ada' } },
  { id: '2', columnId: 'ready', title: 'Form kit', subtitle: 'Labels, password, selects', color: '#0d9488' },
  { id: '3', columnId: 'doing', title: 'Markdown editor', subtitle: 'Toolbar and upload', badge: 'docs', color: '#0369a1' },
  { id: '4', columnId: 'doing', title: 'Gantt tree', subtitle: 'Parent and child rows' },
  { id: '5', columnId: 'review', title: 'Docs shell', subtitle: 'Menu by type', color: '#7c3aed' },
  { id: '6', columnId: 'done', title: 'Theme pickers', badge: 'done' },
]);
<KanbanBoard
  columns={[
    { id: 'backlog', label: 'Backlog' },
    { id: 'ready', label: 'Ready' },
    { id: 'doing', label: 'Doing', color: '#0d9488' },
    { id: 'review', label: 'Review' },
    { id: 'done', label: 'Done' },
  ]}
  items={items}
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
      { name: 'onItemMove', type: '(payload: KanbanMovePayload) => void', description: 'Called after a card moves.' },
      { name: 'onItemClick', type: '(item: KanbanItem) => void', description: 'Card click handler.' },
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
    usage: `const [items, setItems] = useState([
  { id: 'lib', label: 'TSUI 0.1', start: '2026-12-08', end: '2026-12-22', group: 'Release' },
  { id: 'theme', label: 'Themes', start: '2026-12-08', end: '2026-12-12', parentId: 'lib', color: '#0d9488' },
  { id: 'md', label: 'Markdown', start: '2026-12-11', end: '2026-12-18', parentId: 'lib', color: '#0369a1' },
  { id: 'boards', label: 'Boards', start: '2026-12-16', end: '2026-12-22', parentId: 'lib', color: '#059669' },
  { id: 'docs', label: 'Docs', start: '2026-12-19', end: '2026-12-21', group: 'Release', color: '#7c3aed' },
]);
<GanttChart items={items} editable onItemsChange={setItems} />`,
    props: [
      { name: 'items', type: 'GanttItem[]', description: 'Rows with id, label, start, end, optional group and parentId.' },
      { name: 'scale', type: "'day' | 'week' | 'month' | 'custom'", defaultValue: "'week'", description: 'Initial scale.' },
      { name: 'editable', type: 'boolean', description: 'Enables move and resize.' },
      { name: 'onItemsChange', type: '(items: GanttItem[]) => void', description: 'Called after an edit.' },
      { name: 'labels', type: 'GanttChartLabels', description: 'Optional today, previous, next, month, empty, maximize, and restore strings.' },
    ],
  },
  {
    id: 'timeline',
    title: 'Timeline',
    group: 'Boards',
    summary: 'Vertical event list with time, badge, and optional click handler.',
    importPath: '@tiag0ss/tsui/timeline',
    importNames: ['Timeline', 'Card'],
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
      { name: 'onItemClick', type: '(item: TimelineItem) => void', description: 'Event click handler.' },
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
  { id: 'file-uploader', title: 'File uploader', group: 'Inputs', summary: 'Drag-and-drop file picker. Pair it with Upload collection to show the queue.', importPath: '@tiag0ss/tsui', importNames: ['FileUploader'], usage: `const [names, setNames] = useState<string[]>([]);\n<FileUploader multiple onFiles={(next) => setNames(next.map((file) => file.name))} />\n{names.length ? <p>{names.join(', ')}</p> : null}`, props: [{ name: 'onFiles', type: '(files: File[]) => void', description: 'Called with the chosen files.' }, { name: 'accept', type: 'string', description: 'Native accept filter.' }, { name: 'multiple', type: 'boolean', description: 'Allows several files.' }, { name: 'disabled', type: 'boolean', description: 'Disables picking and dropping.' }, { name: 'label', type: 'string', description: 'Button label.' }, { name: 'dropLabel', type: 'string', description: 'Drop-area copy.' }], notes: ['Upload collection has its own page and lists the chosen files.'] },
  { id: 'multi-input', title: 'Multi input', group: 'Inputs', summary: 'Token input with optional suggestions.', importPath: '@tiag0ss/tsui', importNames: ['MultiInput'], keywords: ['tokenizer', 'tokens', 'tags'], usage: `const [people, setPeople] = useState(['Ada']);\nconst [tags, setTags] = useState(['ui']);\n<MultiInput tokens={people} onTokensChange={setPeople} suggestions={['Ada', 'Alan', 'Grace', 'Linus']} />\n<MultiInput tokens={tags} onTokensChange={setTags} placeholder="Add a tag" />`, props: [{ name: 'tokens', type: 'string[]', description: 'Current tokens.' }, { name: 'onTokensChange', type: '(tokens: string[]) => void', description: 'Called with the next token list.' }, { name: 'suggestions', type: 'string[]', description: 'Optional autocomplete values.' }, { name: 'placeholder', type: 'string', description: 'Empty-field hint.' }, { name: 'disabled', type: 'boolean', description: 'Disables adding and removing tokens.' }], notes: ['Press Enter or comma to add a token. Backspace on an empty field removes the last token.', 'Suggestions are optional. Without them, the field still accepts free-typed tokens.'] },
  { id: 'search', title: 'Search', group: 'Inputs', summary: 'Search field with scopes, suggestions, and show more.', importPath: '@tiag0ss/tsui', importNames: ['Search'], usage: `const [query, setQuery] = useState('');\nconst [scope, setScope] = useState('all');\n<Search\n  value={query}\n  onChange={setQuery}\n  scope={scope}\n  onScopeChange={setScope}\n  scopes={[{ id: 'all', label: 'All' }, { id: 'people', label: 'People' }]}\n  suggestions={[\n    { id: '1', title: 'Ada Lovelace', description: 'Owner' },\n    { id: '2', title: 'Alan Turing', description: 'Editor' },\n    { id: '3', title: 'Grace Hopper', description: 'Reviewer' },\n    { id: '4', title: 'Linus Torvalds', description: 'Viewer' },\n    { id: '5', title: 'Margaret Hamilton', description: 'Owner' },\n    { id: '6', title: 'Katherine Johnson', description: 'Editor' },\n  ]}\n/>`, props: [{ name: 'value', type: 'string', description: 'Current query.' }, { name: 'onChange', type: '(value: string) => void', description: 'Called when the query changes.' }, { name: 'scopes', type: 'SearchScope[]', description: 'Optional scope options.' }, { name: 'scope', type: 'string', description: 'Selected scope id.' }, { name: 'onScopeChange', type: '(scope: string) => void', description: 'Called when the scope changes.' }, { name: 'suggestions', type: 'SearchSuggestion[]', description: 'Suggestion rows.' }, { name: 'placeholder', type: 'string', defaultValue: "'Search'", description: 'Empty field hint.' }, { name: 'showMoreLabel', type: 'string', defaultValue: "'Show more'", description: 'Label of the extra suggestions action.' }, { name: 'scopeLabel', type: 'string', defaultValue: "'Search scope'", description: 'Accessible name of the scope select.' }] },
  { id: 'range-slider', title: 'Range slider', group: 'Inputs', summary: 'Two-thumb slider for a numeric interval.', importPath: '@tiag0ss/tsui', importNames: ['RangeSlider'], usage: `const [range, setRange] = useState([20, 70]);\nconst [price, setPrice] = useState([15, 45]);\n<RangeSlider label="Score" value={range} onChange={setRange} min={0} max={100} />\n<RangeSlider label="Price" value={price} onChange={setPrice} min={10} max={80} step={5} />`, props: [{ name: 'value', type: '[number, number]', description: 'Start and end of the selected interval.' }, { name: 'onChange', type: '(value: [number, number]) => void', description: 'Called with the next interval.' }, { name: 'min', type: 'number', defaultValue: '0', description: 'Lowest selectable value.' }, { name: 'max', type: 'number', defaultValue: '100', description: 'Highest selectable value.' }, { name: 'step', type: 'number', defaultValue: '1', description: 'Increment between values.' }, { name: 'label', type: 'string', description: 'Visible field label.' }, { name: 'disabled', type: 'boolean', description: 'Disables both thumbs.' }] },
  { id: 'dynamic-date-range', title: 'Dynamic date range', group: 'Inputs', summary: 'Relative ranges such as Today or Last 7 days, plus a custom interval.', importPath: '@tiag0ss/tsui', importNames: ['DynamicDateRange', 'resolveDynamicDateRange'], usage: `const [range, setRange] = useState(() => resolveDynamicDateRange('thisWeek'));\n<DynamicDateRange value={range} onChange={setRange} />` },
  { id: 'form-layout', title: 'Form', group: 'Layout', summary: 'Form grid with groups, labelled items, submit, and field errors.', importPath: '@tiag0ss/tsui', importNames: ['Form', 'FormGroup', 'FormItem', 'TextBox', 'Button'], usage: `const [name, setName] = useState('Ada');\nconst [role, setRole] = useState('Owner');\nconst [errors, setErrors] = useState<Record<string, string>>({});\nconst [saved, setSaved] = useState('');\n<Form\n  columns={2}\n  errors={errors}\n  onSubmit={() => {\n    const next: Record<string, string> = name.trim() ? {} : { name: 'Enter a name.' };\n    setErrors(next);\n    setSaved(Object.keys(next).length ? '' : \`\${name} · \${role}\`);\n  }}\n>\n  <FormGroup title="Identity">\n    <FormItem label="Name" name="name" required>\n      <TextBox value={name} onChange={(event) => setName(event.target.value)} />\n    </FormItem>\n    <FormItem label="Role" name="role">\n      <TextBox value={role} onChange={(event) => setRole(event.target.value)} />\n    </FormItem>\n  </FormGroup>\n  <Button type="submit">Save</Button>\n  {saved ? <p>{saved}</p> : null}\n</Form>`, props: [{ name: 'columns', type: '1 | 2 | 3', defaultValue: '1', description: 'Form grid columns.' }, { name: 'errors', type: 'Record<string, ReactNode>', description: 'Field errors keyed by FormItem name.' }, { name: 'onSubmit', type: '(event: FormEvent<HTMLFormElement>) => void', description: 'Called when the form is submitted. Default submit is prevented.' }, { name: 'children', type: 'ReactNode', description: 'Form groups, items, and actions.' }, { name: 'title', type: 'string', description: 'FormGroup legend.' }, { name: 'label', type: 'string', description: 'FormItem label.' }, { name: 'name', type: 'string', description: 'FormItem key used to read errors[name].' }, { name: 'required', type: 'boolean', description: 'Marks the FormItem as required.' }, { name: 'hint', type: 'ReactNode', description: 'FormItem helper text.' }, { name: 'error', type: 'ReactNode', description: 'FormItem error. Overrides errors[name].' }], notes: ['FormItem uses Field, so the label, hint, and error attach to the control.', 'Pass errors keyed by FormItem name.'] },

  { id: 'icon', title: 'Icon', group: 'Data display', summary: 'Lucide stroke icon. Pass a name from ICON_NAMES.', importPath: '@tiag0ss/tsui', importNames: ['Icon', 'Button'], usage: `<Icon name="search" size={20} />\n<Icon name="settings" size={20} />\n<Icon name="house" size={20} />\n<Icon name="pizza" size={20} />\n<Icon name="rocket" size={20} />\n<Icon name="triangle-exclamation-point" size={20} title="Warning" />\n<Button size="sm" variant="secondary" onClick={() => undefined}>Browse all icons</Button>`, props: [{ name: 'name', type: 'IconName', description: 'Lucide icon name from ICON_NAMES.' }, { name: 'size', type: 'number', defaultValue: '16', description: 'Width and height in pixels.' }, { name: 'title', type: 'string', description: 'Accessible name. Omit for decorative icons.' }, { name: 'className', type: 'string', description: 'Extra class on the SVG.' }], notes: ['Icons come from Lucide. The full list lives on the Icons page, next to Theme.'] },
  { id: 'avatar-group', title: 'Avatar group', group: 'Data display', summary: 'Overlapping avatars with an overflow count.', importPath: '@tiag0ss/tsui', importNames: ['AvatarGroup'], usage: `<AvatarGroup items={[{ name: 'Ada' }, { name: 'Alan' }, { name: 'Grace' }, { name: 'Linus' }, { name: 'Margaret' }]} />` },
  { id: 'calendar-legend', title: 'Calendar legend', group: 'Inputs', summary: 'Legend of date types for Date picker.', importPath: '@tiag0ss/tsui', importNames: ['DatePicker', 'CalendarLegend'], usage: `const [value, setValue] = useState('2026-12-19');\n<DatePicker variant="calendar" value={value} onChange={setValue} />\n<CalendarLegend\n  items={[\n    { id: 'today', label: 'Today', color: '#0d9488' },\n    { id: 'busy', label: 'Busy', color: '#d97706' },\n  ]}\n/>` },
  { id: 'carousel', title: 'Carousel', group: 'Data display', summary: 'Paged slides with previous, next, and dots.', importPath: '@tiag0ss/tsui', importNames: ['Carousel'], usage: `<Carousel>\n  <div>First slide</div>\n  <div>Second slide</div>\n  <div>Third slide</div>\n</Carousel>` },
  { id: 'expandable-text', title: 'Expandable text', group: 'Data display', summary: 'Long copy with show more and show less.', importPath: '@tiag0ss/tsui', importNames: ['ExpandableText'], usage: `<ExpandableText>\n  TSUI includes forms, overlays, tables, Markdown, and boards in one library. This paragraph is long enough to collapse until the reader asks for the rest of the copy.\n</ExpandableText>` },
  { id: 'media-gallery', title: 'Media gallery', group: 'Data display', summary: 'Main image with a thumbnail strip.', importPath: '@tiag0ss/tsui', importNames: ['MediaGallery'], usage: `<MediaGallery\n  items={[\n    { id: '1', src: 'https://picsum.photos/id/1015/640/360', alt: 'River', title: 'River' },\n    { id: '2', src: 'https://picsum.photos/id/1016/640/360', alt: 'Canyon', title: 'Canyon' },\n    { id: '3', src: 'https://picsum.photos/id/1025/640/360', alt: 'Pug', title: 'Pug' },\n  ]}\n/>` },
  { id: 'notification-list', title: 'Notification list', group: 'Feedback', summary: 'Persistent notification items with read state.', importPath: '@tiag0ss/tsui', importNames: ['NotificationList'], usage: `<NotificationList\n  items={[\n    { id: '1', title: 'Build ready', text: 'Playground compiled.', time: '2m' },\n    { id: '2', title: 'Theme saved', text: 'Synapse palette.', time: '1h', read: true },\n  ]}\n/>` },
  { id: 'status-text', title: 'Status text', group: 'Data display', summary: 'Status pill with a colour dot. inverted fills the pill with the semantic colour.', importPath: '@tiag0ss/tsui', importNames: ['StatusText'], usage: `<StatusText state="success">Active</StatusText>\n<StatusText state="warning">Pending</StatusText>\n<StatusText state="error">Blocked</StatusText>\n<StatusText state="info">In review</StatusText>\n<StatusText>Draft</StatusText>\n<StatusText state="success" inverted>Active</StatusText>\n<StatusText state="warning" inverted>Pending</StatusText>\n<StatusText state="error" inverted>Blocked</StatusText>` },
  { id: 'metric-header', title: 'Metric header', group: 'Data display', summary: 'KPI header with value, scale, and trend.', importPath: '@tiag0ss/tsui', importNames: ['MetricHeader'], usage: `<MetricHeader title="Revenue" subtitle="This month" value="12.4" scale="k EUR" trend="up" state="success" />` },
  { id: 'metric-stat', title: 'Metric stat', group: 'Data display', summary: 'Compact numeric KPI.', importPath: '@tiag0ss/tsui', importNames: ['MetricStat'], usage: `<MetricStat title="Open tasks" number={18} unit="items" state="warning" />` },
  { id: 'hero-banner', title: 'Hero banner', group: 'Layout', summary: 'Page hero with title, subtitle, and actions.', importPath: '@tiag0ss/tsui', importNames: ['HeroBanner', 'Button'], usage: `<HeroBanner title="TSUI" subtitle="Reusable React components." actions={<Button>Open docs</Button>} />` },
  { id: 'card-header', title: 'Card header', group: 'Layout', summary: 'Card heading with avatar, subtitle, and action.', importPath: '@tiag0ss/tsui', importNames: ['Card', 'CardHeader', 'Avatar', 'Button'], usage: `<Card>\n  <CardHeader title="Ada Lovelace" subtitle="Owner" avatar={<Avatar name="Ada" size="sm" />} action={<Button size="sm">Edit</Button>} />\n  Card body\n</Card>` },

  { id: 'validation-list', title: 'Validation list', group: 'Feedback', summary: 'Grouped validation messages with a details dialog.', importPath: '@tiag0ss/tsui', importNames: ['ValidationList', 'ValidationListButton'], usage: `const [open, setOpen] = useState(true);\nconst items = [\n  { id: '1', title: 'Name is required', type: 'error', group: 'Form', details: 'Enter a name before saving.' },\n  { id: '2', title: 'Draft is unsaved', type: 'warning', group: 'Form', subtitle: 'Save before leaving the page.' },\n];\n<ValidationListButton count={items.length} onClick={() => setOpen((value) => !value)} />\n{open ? <ValidationList items={items} /> : <p>Messages hidden.</p>}`, props: [{ name: 'items', type: 'ValidationListItem[]', description: 'Messages with id, title, and optional subtitle, type, group, and details.' }, { name: 'emptyLabel', type: 'string', defaultValue: "'No messages'", description: 'Copy shown when items is empty.' }, { name: 'count', type: 'number', description: 'ValidationListButton count.' }, { name: 'onClick', type: '() => void', description: 'ValidationListButton click handler, usually toggling the list.' }], notes: ['Click a message to open its details. Validation list button toggles the list.'] },
  { id: 'message-box', title: 'Message box', group: 'Overlays', summary: 'Typed confirm or alert dialog, including the imperative showMessageBox helper.', importPath: '@tiag0ss/tsui', importNames: ['MessageBox', 'showMessageBox', 'Button', 'useToast'], usage: `const [open, setOpen] = useState(false);\nconst [alertOpen, setAlertOpen] = useState(false);\nconst { showToast } = useToast();\n<Button variant="danger" onClick={() => setOpen(true)}>Confirm delete</Button>\n<Button variant="secondary" onClick={() => setAlertOpen(true)}>Show alert</Button>\n<Button variant="secondary" onClick={async () => {\n  const action = await showMessageBox({\n    type: 'warning',\n    title: 'Unsaved changes',\n    message: 'Leave this page without saving?',\n  });\n  showToast({ message: \`Action: \${action}\` });\n}}>Imperative warning</Button>\n<MessageBox\n  open={open}\n  type="confirm"\n  title="Delete board?"\n  message="Cards stay in the archive for 30 days."\n  confirmLabel="Delete"\n  danger\n  onAction={(action) => {\n    setOpen(false);\n    if (action === 'yes') showToast({ message: 'Board deleted', tone: 'success' });\n  }}\n/>\n<MessageBox open={alertOpen} type="information" title="Export ready" message="The CSV is available in Downloads." onAction={() => setAlertOpen(false)} />`, props: [{ name: 'type', type: "'confirm' | 'information' | 'warning' | 'error' | 'success'", description: 'Dialog tone and button set. Confirm shows Cancel; the other types are alerts.' }, { name: 'title', type: 'string', description: 'Dialog title.' }, { name: 'message', type: 'ReactNode', description: 'Dialog body.' }, { name: 'danger', type: 'boolean', description: 'Danger confirm button.' }, { name: 'altConfirmLabel', type: 'string', description: 'Optional extra confirm action. Calls onAction with alt.' }], keywords: ['confirm modal', 'alert'], notes: ['onAction receives yes or cancel for confirm, ok for alerts, and alt when altConfirmLabel is used.'] },
  { id: 'time-range', title: 'Time range', group: 'Inputs', summary: 'Start and end time with optional clock pickers.', importPath: '@tiag0ss/tsui', importNames: ['TimeRangePicker'], usage: `const [range, setRange] = useState({ start: '09:00', end: '17:30' });\n<TimeRangePicker start={range.start} end={range.end} onChange={setRange} />` },
  { id: 'date-time-range', title: 'Date time range', group: 'Inputs', summary: 'Compact range field with a dual-month calendar, presets, and start/end times.', importPath: '@tiag0ss/tsui', importNames: ['DateTimeRangePicker'], usage: `const [range, setRange] = useState({ startDate: '2026-12-18', startTime: '09:00', endDate: '2026-12-22', endTime: '17:30' });\n<DateTimeRangePicker {...range} onChange={setRange} />`, props: [{ name: 'startDate', type: 'string', description: 'ISO start date.' }, { name: 'startTime', type: 'string', description: 'Start time as HH:MM.' }, { name: 'endDate', type: 'string', description: 'ISO end date.' }, { name: 'endTime', type: 'string', description: 'End time as HH:MM.' }, { name: 'onChange', type: '(next: { startDate: string; startTime: string; endDate: string; endTime: string }) => void', description: 'Called with the next range.' }, { name: 'labels', type: 'DatePickerLabels', description: 'Optional preset, month navigation, time, and range strings.' }] },
  { id: 'context-menu', title: 'Context menu', group: 'Navigation', summary: 'Right-click menu with nested items.', importPath: '@tiag0ss/tsui', importNames: ['ContextMenu', 'useToast'], usage: `const { showToast } = useToast();\n<ContextMenu\n  items={[\n    { id: 'copy', label: 'Copy', onClick: () => showToast({ message: 'Copied' }) },\n    { id: 'share', label: 'Share', children: [{ id: 'link', label: 'Copy link', onClick: () => showToast({ message: 'Link copied' }) }] },\n  ]}\n>\n  <div>Right click this area</div>\n</ContextMenu>` },

  { id: 'app-header', title: 'App header', group: 'Navigation', summary: 'Application header with search, notifications, products, and user menu.', importPath: '@tiag0ss/tsui', importNames: ['AppHeader', 'Search', 'NotificationList', 'AppSwitcher', 'UserMenu'], usage: `const [query, setQuery] = useState('');\n<AppHeader\n  title="TSUI"\n  search={<Search value={query} onChange={setQuery} />}\n  notificationCount={2}\n  notifications={<NotificationList items={[{ id: '1', title: 'New comment', time: 'now' }]} />}\n  appSwitcher={<AppSwitcher items={[{ id: 'docs', title: 'Docs', subtitle: 'Library' }]} />}\n  userMenu={<UserMenu name="Ada" subtitle="Owner" items={[{ id: 'out', label: 'Sign out' }]} />}\n/>` },
  {
    id: 'wizard',
    title: 'Wizard',
    group: 'Navigation',
    summary: 'Multi-step flow that uses Stepper for progress, plus content, validation, and finish.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Wizard', 'TextBox'],
    usage: `const [step, setStep] = useState(0);
<Wizard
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
    importNames: ['NavigationLayout', 'Button'],
    usage: `const [section, setSection] = useState('Inbox');\n<NavigationLayout\n  navigation={\n    <nav aria-label="Mailbox">\n      {['Inbox', 'Archive', 'Sent'].map((item) => (\n        <Button key={item} size="sm" variant={section === item ? 'secondary' : 'ghost'} onClick={() => setSection(item)}>\n          {item}\n        </Button>\n      ))}\n    </nav>\n  }\n>\n  <strong>{section}</strong>\n  <p>This shell places a collapsible navigation slot beside page content. Use Sidebar for the app rail.</p>\n</NavigationLayout>`,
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

  { id: 'toolbar', title: 'Toolbar', group: 'Layout', summary: 'Action bar with spacer, separator, select, and overflow.', importPath: '@tiag0ss/tsui', importNames: ['Toolbar', 'ToolbarSpacer', 'ToolbarSeparator', 'ToolbarSelect', 'Button'], usage: `const [filter, setFilter] = useState('all');\nconst [status, setStatus] = useState('Ready');\n<Toolbar overflow={<Button variant="toolbar" onClick={() => setStatus('Archived')}>Archive</Button>}>\n  <Button variant="toolbar" onClick={() => setStatus('New item')}>New</Button>\n  <ToolbarSeparator />\n  <ToolbarSelect value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter">\n    <option value="all">All</option>\n    <option value="open">Open</option>\n  </ToolbarSelect>\n  <ToolbarSpacer />\n  <Button variant="toolbar" onClick={() => setStatus('Saved')}>Save</Button>\n</Toolbar>\n<p>{status}</p>`, notes: ['Toolbar lays out commands on a page. Wrap it in Page sticky chrome when the bar should stay at the top while the page scrolls.', 'Page sticky actions is the bottom commit row, such as Publish and Discard.'] },
  { id: 'split-button', title: 'Split button', group: 'Inputs', summary: 'Primary action with a secondary menu.', importPath: '@tiag0ss/tsui', importNames: ['SplitButton'], usage: `const [status, setStatus] = useState('No action yet');\n<SplitButton\n  label="Save"\n  onClick={() => setStatus('Saved')}\n  items={[\n    { id: 'draft', label: 'Save draft', onClick: () => setStatus('Draft saved') },\n    { id: 'copy', label: 'Save copy', onClick: () => setStatus('Copy saved') },\n  ]}\n/>\n<p>{status}</p>` },
  { id: 'splitter', title: 'Splitter layout', group: 'Layout', summary: 'Two resizable panes.', importPath: '@tiag0ss/tsui', importNames: ['SplitterLayout'], usage: `<SplitterLayout start={<p>Left pane</p>} end={<p>Right pane</p>} />` },
  { id: 'panel', title: 'Panel', group: 'Layout', summary: 'Collapsible section with a header.', importPath: '@tiag0ss/tsui', importNames: ['Panel'], usage: `<Panel header="Details">Panel body</Panel>` },
  { id: 'page-layout', title: 'Page', group: 'Layout', summary: 'Page shell with header, body, and footer. Bar is the compact header/footer strip.', importPath: '@tiag0ss/tsui', importNames: ['Page', 'Bar', 'Button'], usage: `<Page header={<Bar start="Inbox" middle="12 items" end={<Button size="sm">New</Button>} />} footer={<Bar middle="Footer" />}>\n  Page body\n</Page>` },
  {
    id: 'scroll-page',
    title: 'Scroll page',
    group: 'Layout',
    summary: 'Page title with a header that can stay pinned while the body scrolls.',
    importPath: '@tiag0ss/tsui',
    importNames: ['ScrollPage', 'FilterToolbar', 'FilterToolbarField', 'TextBox', 'Button', 'Paper'],
    usage: `<ScrollPage\n  className="pg-scroll-page"\n  title="Orders"\n  subtitle="This week"\n  actions={<Button size="sm">New order</Button>}\n  header={\n    <FilterToolbar>\n      <FilterToolbarField label="Customer">\n        <TextBox placeholder="Customer" />\n      </FilterToolbarField>\n    </FilterToolbar>\n  }\n>\n  {Array.from({ length: 12 }, (_, index) => (\n    <Paper key={index}>\n      <strong>Order {1840 + index}</strong>\n      <p>Customer {index % 2 === 0 ? 'Northwind' : 'Contoso'} · {index % 3 === 0 ? 'Open' : 'Shipped'}</p>\n    </Paper>\n  ))}\n</ScrollPage>`,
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
    id: 'side-content',
    title: 'Side content',
    group: 'Layout',
    summary: 'Main content with a responsive side pane that can change width, side, and visibility.',
    importPath: '@tiag0ss/tsui',
    importNames: ['SideContent', 'Button', 'Paper'],
    usage: `const [sidePosition, setSidePosition] = useState<'start' | 'end'>('end');\nconst [showSide, setShowSide] = useState(true);\nconst [equalSplit, setEqualSplit] = useState(false);\n<Button size="sm" variant={sidePosition === 'start' ? 'secondary' : 'ghost'} onClick={() => setSidePosition('start')}>Side start</Button>\n<Button size="sm" variant={sidePosition === 'end' ? 'secondary' : 'ghost'} onClick={() => setSidePosition('end')}>Side end</Button>\n<Button size="sm" variant={showSide ? 'secondary' : 'ghost'} onClick={() => setShowSide((value) => !value)}>{showSide ? 'Hide side' : 'Show side'}</Button>\n<Button size="sm" variant={equalSplit ? 'secondary' : 'ghost'} onClick={() => setEqualSplit((value) => !value)}>Equal split</Button>\n<SideContent\n  sidePosition={sidePosition}\n  showSide={showSide}\n  equalSplit={equalSplit}\n  sideWidth="18rem"\n  main={\n    <Paper>\n      <strong>Invoice 2048</strong>\n      <p>Main content stays flexible. The side pane can move, hide, or share the width equally.</p>\n    </Paper>\n  }\n  side={\n    <>\n      <strong>Details</strong>\n      <p>Due 12 Jan · EUR 1,240 · Status Open</p>\n    </>\n  }\n/>`,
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
  { id: 'column-layout', title: 'Column layout', group: 'Layout', summary: 'One to three column master-detail layout.', importPath: '@tiag0ss/tsui', importNames: ['ColumnLayout'], usage: `<ColumnLayout start={<p>List</p>} mid={<p>Detail</p>} />` },
  { id: 'detail-page', title: 'Detail page', group: 'Layout', summary: 'Detail header with anchored sections.', importPath: '@tiag0ss/tsui', importNames: ['DetailPage'], usage: `<DetailPage\n  title="Ada Lovelace"\n  subtitle="Owner"\n  sections={[\n    { id: 'about', title: 'About', content: 'Profile details.' },\n    { id: 'activity', title: 'Activity', content: 'Recent changes.' },\n  ]}\n/>` },
  {
    id: 'filter-toolbar',
    title: 'Filter toolbar',
    group: 'Layout',
    summary: 'Labeled filter fields, applied chips, and actions for narrowing a list.',
    importPath: '@tiag0ss/tsui',
    importNames: ['FilterToolbar', 'FilterToolbarField', 'TextBox', 'SearchableSelect', 'Button', 'Chip', 'Table'],
    usage: `const people = [
  { id: '1', name: 'Ada Lovelace', role: 'Editor', status: 'Active' },
  { id: '2', name: 'Grace Hopper', role: 'Admin', status: 'Active' },
  { id: '3', name: 'Alan Turing', role: 'Viewer', status: 'Invited' },
  { id: '4', name: 'Katherine Johnson', role: 'Editor', status: 'Active' },
  { id: '5', name: 'Donald Knuth', role: 'Admin', status: 'Disabled' },
];
const [name, setName] = useState('');
const [role, setRole] = useState('');
const [status, setStatus] = useState('');
const [applied, setApplied] = useState({ name: '', role: '', status: '' });
const rows = people.filter((person) => {
  const matchesName = person.name.toLowerCase().includes(applied.name.trim().toLowerCase());
  const matchesRole = !applied.role || person.role === applied.role;
  const matchesStatus = !applied.status || person.status === applied.status;
  return matchesName && matchesRole && matchesStatus;
});
const chips = [
  applied.name ? { id: 'name', label: \`Name: \${applied.name}\` } : null,
  applied.role ? { id: 'role', label: \`Role: \${applied.role}\` } : null,
  applied.status ? { id: 'status', label: \`Status: \${applied.status}\` } : null,
].filter((chip): chip is { id: string; label: string } => Boolean(chip));
const clear = () => {
  setName('');
  setRole('');
  setStatus('');
  setApplied({ name: '', role: '', status: '' });
};
<FilterToolbar
  collapsible
  activeCount={chips.length}
  onClear={clear}
  applied={
    chips.length
      ? chips.map((chip) => (
          <Chip
            key={chip.id}
            label={chip.label}
            onDelete={() => {
              const next = { ...applied, [chip.id]: '' };
              setApplied(next);
              if (chip.id === 'name') setName('');
              if (chip.id === 'role') setRole('');
              if (chip.id === 'status') setStatus('');
            }}
          />
        ))
      : undefined
  }
  actions={<Button onClick={() => setApplied({ name, role, status })}>Apply</Button>}
>
  <FilterToolbarField label="Name">
    <TextBox value={name} onChange={(event) => setName(event.target.value)} placeholder="Search people" />
  </FilterToolbarField>
  <FilterToolbarField label="Role">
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
  </FilterToolbarField>
  <FilterToolbarField label="Status">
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
  </FilterToolbarField>
</FilterToolbar>
<p>{rows.length === 1 ? '1 person' : \`\${rows.length} people\`}</p>
<Table
  columns={[
    { id: 'name', header: 'Name', accessor: (row) => row.name },
    { id: 'role', header: 'Role', accessor: (row) => row.role },
    { id: 'status', header: 'Status', accessor: (row) => row.status },
  ]}
  rows={rows}
  emptyMessage="No people match these filters."
/>`,
    props: [
      { name: 'children', type: 'ReactNode', description: 'Filter fields. Prefer FilterToolbarField for labels.' },
      { name: 'actions', type: 'ReactNode', description: 'Apply, reset, or other actions.' },
      { name: 'applied', type: 'ReactNode', description: 'Chips or summary of the filters currently in use.' },
      { name: 'title', type: 'ReactNode', defaultValue: "'Filters'", description: 'Filter toolbar heading.' },
      { name: 'activeCount', type: 'number', defaultValue: '0', description: 'Badge shown next to the title.' },
      { name: 'onClear', type: '() => void', description: 'Shows Clear when activeCount is greater than zero.' },
      { name: 'clearLabel', type: 'string', defaultValue: "'Clear'", description: 'Clear button text.' },
      { name: 'hideLabel', type: 'string', defaultValue: "'Hide filters'", description: 'Collapsible button text while the fields are visible.' },
      { name: 'showLabel', type: 'string', defaultValue: "'Show filters'", description: 'Collapsible button text while the fields are hidden.' },
      { name: 'collapsible', type: 'boolean', defaultValue: 'false', description: 'Lets the user hide the fields.' },
      { name: 'defaultOpen', type: 'boolean', defaultValue: 'true', description: 'Initial expanded state when collapsible.' },
    ],
    keywords: ['collapsible filter panel', 'filters'],
    notes: ['Set collapsible to hide and show the fields. Clear appears when activeCount is greater than zero and onClear is set.'],
  },

  { id: 'action-sheet', title: 'Action sheet', group: 'Overlays', summary: 'Bottom sheet of actions.', importPath: '@tiag0ss/tsui', importNames: ['ActionSheet', 'Button'], usage: `const [open, setOpen] = useState(false);\n<Button onClick={() => setOpen(true)}>Open actions</Button>\n<ActionSheet\n  open={open}\n  actions={[{ id: 'edit', label: 'Edit' }, { id: 'delete', label: 'Delete', danger: true }]}\n  onClose={() => setOpen(false)}\n/>` },
  { id: 'picker-dialog', title: 'Picker dialog', group: 'Overlays', summary: 'Searchable single or multi selection dialog.', importPath: '@tiag0ss/tsui', importNames: ['PickerDialog', 'Button'], usage: `const [open, setOpen] = useState(false);\nconst [ids, setIds] = useState<string[]>([]);\n<Button onClick={() => setOpen(true)}>Select people</Button>\n<PickerDialog\n  open={open}\n  multiple\n  items={[{ id: 'ada', title: 'Ada Lovelace' }, { id: 'alan', title: 'Alan Turing' }]}\n  selectedIds={ids}\n  onConfirm={setIds}\n  onClose={() => setOpen(false)}\n/>\n<p>{ids.join(', ') || 'None selected'}</p>` },
  { id: 'view-settings', title: 'View settings', group: 'Overlays', summary: 'Dialog for sort, filter, and group.', importPath: '@tiag0ss/tsui', importNames: ['ViewSettings', 'Button'], usage: `const [open, setOpen] = useState(false);\n<Button onClick={() => setOpen(true)}>View settings</Button>\n<ViewSettings\n  open={open}\n  sortFields={[{ id: 'name', label: 'Name' }, { id: 'role', label: 'Role' }]}\n  filterFields={[{ id: 'role', label: 'Role', options: ['Owner', 'Editor'] }]}\n  groupFields={[{ id: 'role', label: 'Role' }]}\n  onConfirm={() => undefined}\n  onClose={() => setOpen(false)}\n/>` },
  { id: 'saved-views', title: 'Saved views', group: 'Inputs', summary: 'Saved view selector.', importPath: '@tiag0ss/tsui', importNames: ['SavedViews'], usage: `const [view, setView] = useState('default');\n<SavedViews\n  value={view}\n  onChange={setView}\n  onSave={() => undefined}\n  views={[\n    { id: 'default', label: 'Standard' },\n    { id: 'compact', label: 'Compact' },\n  ]}\n/>` },
  { id: 'user-settings', title: 'User settings', group: 'Overlays', summary: 'Settings dialog with appearance pickers.', importPath: '@tiag0ss/tsui', importNames: ['UserSettingsDialog', 'Button'], usage: `const [open, setOpen] = useState(false);\n<Button onClick={() => setOpen(true)}>Open settings</Button>\n<UserSettingsDialog open={open} onClose={() => setOpen(false)} />` },
  { id: 'upload-collection', title: 'Upload collection', group: 'Inputs', summary: 'Queue of files after they are chosen. It shows name, size, progress, and remove.', importPath: '@tiag0ss/tsui', importNames: ['UploadCollection', 'FileUploader'], usage: `const [files, setFiles] = useState([\n  { id: '1', name: 'notes.md', size: 2400, status: 'done' },\n  { id: '2', name: 'diagram.png', size: 88000, status: 'uploading', progress: 45 },\n]);\nconst addFiles = (next) => {\n  const added = next.map((file) => ({\n    id: \`\${file.name}-\${file.size}-\${Date.now()}\`,\n    name: file.name,\n    size: file.size,\n    status: 'uploading',\n    progress: 8,\n  }));\n  setFiles((current) => [...current, ...added]);\n  added.forEach((item) => {\n    let progress = 8;\n    const timer = window.setInterval(() => {\n      progress = Math.min(100, progress + 18);\n      setFiles((current) =>\n        current.map((file) =>\n          file.id === item.id ? { ...file, progress, status: progress >= 100 ? 'done' : 'uploading' } : file,\n        ),\n      );\n      if (progress >= 100) window.clearInterval(timer);\n    }, 220);\n  });\n};\n<FileUploader multiple onFiles={addFiles} />\n<UploadCollection items={files} onRemove={(id) => setFiles((current) => current.filter((item) => item.id !== id))} />`, props: [{ name: 'items', type: 'UploadedFile[]', description: 'Files with id, name, optional size, status, progress, and error.' }, { name: 'onRemove', type: '(id: string) => void', description: 'Shows a remove button for each file.' }, { name: 'emptyLabel', type: 'string', defaultValue: "'No files'", description: 'Copy shown when the queue is empty.' }], notes: ['Upload collection does not pick files. Use File uploader to choose them, then pass the queue here.'] },
  { id: 'barcode-scanner', title: 'Barcode scanner', group: 'Overlays', summary: 'Camera dialog that uses BarcodeDetector when the browser supports it.', importPath: '@tiag0ss/tsui', importNames: ['BarcodeScannerDialog', 'Button'], usage: `const [open, setOpen] = useState(false);\nconst [code, setCode] = useState('');\n<Button onClick={() => setOpen(true)}>Scan</Button>\n<BarcodeScannerDialog open={open} onScan={setCode} onClose={() => setOpen(false)} />\n{code ? <p>{code}</p> : null}` },

  { id: 'label', title: 'Label', group: 'Inputs', summary: 'Form label with optional required marker and hint.', importPath: '@tiag0ss/tsui', importNames: ['Label', 'TextBox'], usage: `<Label htmlFor="doc-label-email" required hint="Used for sign-in.">Email</Label>\n<TextBox id="doc-label-email" type="email" />`, props: [{ name: 'required', type: 'boolean', description: 'Shows a required marker.' }, { name: 'hint', type: 'ReactNode', description: 'Helper text under the label.' }] },
  { id: 'time-picker', title: 'Time picker', group: 'Inputs', summary: 'Time control that stores HH:MM. Default is the keyboard field. Use native, clock, or digital for the other faces.', importPath: '@tiag0ss/tsui', importNames: ['TimePicker', 'Button'], keywords: ['time field', 'time clock', 'digital clock'], usage: `const [time, setTime] = useState('09:30');\nconst [hour12, setHour12] = useState(false);\n<TimePicker value={time} onChange={setTime} />\n<TimePicker variant="native" value={time} onChange={setTime} />\n<div>\n  <Button size="sm" variant={hour12 ? 'secondary' : 'primary'} onClick={() => setHour12(false)}>24H</Button>\n  <Button size="sm" variant={hour12 ? 'primary' : 'secondary'} onClick={() => setHour12(true)}>12H</Button>\n</div>\n<TimePicker variant="clock" value={time} onChange={setTime} hour12={hour12} />\n<TimePicker variant="digital" value={time} onChange={setTime} />\n<p>{time || 'Incomplete'}</p>`, props: [{ name: 'value', type: 'string', description: 'HH:MM, or empty while the field sections are incomplete.' }, { name: 'onChange', type: '(value: string) => void', description: 'Called with the next time.' }, { name: 'variant', type: "'field' | 'native' | 'clock' | 'digital'", defaultValue: "'field'", description: 'field is keyboard sections, native is input type=time, clock is analog, digital is hour and minute columns.' }, { name: 'hour12', type: 'boolean', defaultValue: 'true', description: 'Clock face AM/PM. Set false for 24-hour.' }, { name: 'minuteStep', type: 'number', defaultValue: '5', description: 'Minute increment for the digital variant.' }, { name: 'min', type: 'string', description: 'Earliest allowed HH:MM.' }, { name: 'max', type: 'string', description: 'Latest allowed HH:MM.' }], notes: ['The clock face defaults to 12-hour. Digital hours are 00–23.'] },
  { id: 'date-time-picker', title: 'Date time picker', group: 'Inputs', summary: 'Date and time on one control.', importPath: '@tiag0ss/tsui', importNames: ['DateTimePicker'], usage: `const [value, setValue] = useState({ date: '2026-12-19', time: '09:30' });\n<DateTimePicker date={value.date} time={value.time} onChange={setValue} />`, props: [{ name: 'date', type: 'string', description: 'ISO date.' }, { name: 'time', type: 'string', description: 'HH:MM time.' }, { name: 'onChange', type: '(next: { date: string; time: string }) => void', description: 'Called with the next date and time.' }, { name: 'labels', type: 'DatePickerLabels', description: 'Optional calendar strings passed to DatePicker.' }] },
  { id: 'date-range-picker', title: 'Date range picker', group: 'Inputs', summary: 'Compact range field with presets and a dual-month calendar.', importPath: '@tiag0ss/tsui', importNames: ['DateRangePicker'], usage: `const [range, setRange] = useState({ start: '2026-12-18', end: '2026-12-22' });\n<DateRangePicker start={range.start} end={range.end} onChange={setRange} />\n<p>{range.start} → {range.end}</p>`, props: [{ name: 'start', type: 'string', description: 'ISO start date.' }, { name: 'end', type: 'string', description: 'ISO end date.' }, { name: 'onChange', type: '(next: { start: string; end: string }) => void', description: 'Called with the next range.' }, { name: 'min', type: 'string', description: 'Earliest selectable date.' }, { name: 'max', type: 'string', description: 'Latest selectable date.' }, { name: 'labels', type: 'DatePickerLabels', description: 'Optional preset, month navigation, and range strings.' }] },
  { id: 'color-palette-popover', title: 'Color palette popover', group: 'Inputs', summary: 'Trigger that opens a color palette.', importPath: '@tiag0ss/tsui', importNames: ['ColorPalettePopover'], usage: `const [color, setColor] = useState('#2563eb');\n<ColorPalettePopover value={color} onChange={setColor} />` },

  { id: 'count-badge', title: 'Count badge', group: 'Data display', summary: 'Numeric badge overlaid on another control.', importPath: '@tiag0ss/tsui', importNames: ['CountBadge', 'Button'], usage: `<CountBadge count={4}>\n  <Button variant="secondary">Inbox</Button>\n</CountBadge>` },
  { id: 'segmented-tag-badge', title: 'Segmented tag badge', group: 'Data display', summary: 'Badge that splits names such as product/ui into adjacent segments.', importPath: '@tiag0ss/tsui', importNames: ['SegmentedTagBadge'], usage: `<SegmentedTagBadge name="product/ui" />\n<SegmentedTagBadge name="design/system/tokens" color="#0d9488" />\n<SegmentedTagBadge name="docs" />`, props: [{ name: 'name', type: 'string', description: 'Slash-separated tag path.' }, { name: 'color', type: 'string | null', description: 'Optional accent colour for the border and text.' }] },
  { id: 'avatar-badge', title: 'Avatar badge', group: 'Data display', summary: 'Status or count badge on an avatar.', importPath: '@tiag0ss/tsui', importNames: ['AvatarBadge', 'Avatar'], usage: `<AvatarBadge status="online"><Avatar name="Ada Lovelace" /></AvatarBadge>\n<AvatarBadge count={3}><Avatar name="Alan Turing" /></AvatarBadge>` },

  { id: 'page-loading-skeleton', title: 'Page loading skeleton', group: 'Feedback', summary: 'Placeholder blocks for a page shell while content loads.', importPath: '@tiag0ss/tsui', importNames: ['PageLoadingSkeleton'], usage: `<PageLoadingSkeleton />`, props: [{ name: '(none)', type: '—', description: 'No props. Renders a header, toolbar, and body placeholder.' }], notes: ['Use this while a page shell is loading.'] },
  { id: 'app-switcher', title: 'App switcher', group: 'Navigation', summary: 'Grid menu for switching products.', importPath: '@tiag0ss/tsui', importNames: ['AppSwitcher'], usage: `<AppSwitcher items={[{ id: 'docs', title: 'Docs', subtitle: 'Library' }, { id: 'boards', title: 'Boards', subtitle: 'Kanban' }]} />` },
  { id: 'user-menu', title: 'User menu', group: 'Navigation', summary: 'Avatar trigger with account actions.', importPath: '@tiag0ss/tsui', importNames: ['UserMenu'], usage: `<UserMenu name="Ada" subtitle="Owner" items={[{ id: 'out', label: 'Sign out' }]} />` },

  { id: 'box', title: 'Box', group: 'Layout', summary: 'Generic layout element. Defaults to a div.', importPath: '@tiag0ss/tsui', importNames: ['Box'], usage: `<Box>Content</Box>` },
  { id: 'stack', title: 'Stack', group: 'Layout', summary: 'Flex stack with gap, alignment, and wrapping.', importPath: '@tiag0ss/tsui', importNames: ['Stack', 'Paper', 'Button'], usage: `<Stack gap={4}>\n  <Stack gap={3}>\n    <Paper>\n      <strong>Inbox</strong>\n      <p>12 unread messages</p>\n    </Paper>\n    <Paper>\n      <strong>Archive</strong>\n      <p>Filed conversations</p>\n    </Paper>\n  </Stack>\n  <Stack direction="row" gap={2} align="center" wrap>\n    <Button>Save</Button>\n    <Button variant="secondary">Save draft</Button>\n    <Button variant="ghost">Cancel</Button>\n  </Stack>\n</Stack>` },
  {
    id: 'container',
    title: 'Container',
    group: 'Layout',
    summary: 'Centered content column with a max width.',
    importPath: '@tiag0ss/tsui',
    importNames: ['Container', 'Button', 'Paper'],
    usage: `const [maxWidth, setMaxWidth] = useState<'sm' | 'md' | 'lg' | 'xl' | false>('md');\n{(['sm', 'md', 'lg', 'xl', false] as const).map((value) => (\n  <Button key={String(value)} size="sm" variant={maxWidth === value ? 'secondary' : 'ghost'} onClick={() => setMaxWidth(value)}>\n    {value === false ? 'Full' : value}\n  </Button>\n))}\n<Container maxWidth={maxWidth}>\n  <Paper>\n    <strong>Centered column</strong>\n    <p>maxWidth {maxWidth === false ? 'false' : maxWidth}. The column stays in the middle of the page and stops growing past the selected width.</p>\n  </Paper>\n</Container>`,
    props: [
      { name: 'maxWidth', type: "false | 'sm' | 'md' | 'lg' | 'xl'", defaultValue: "'lg'", description: 'Column width: sm 40rem, md 56rem, lg 72rem, xl 88rem. false uses the full parent width.' },
      { name: 'children', type: 'ReactNode', description: 'Nested content.' },
      { name: 'className', type: 'string', description: 'Extra class name.' },
    ],
    notes: ['The column is centered and keeps horizontal padding. Switch maxWidth to see the column grow or shrink.'],
  },
  { id: 'grid', title: 'Grid', group: 'Layout', summary: 'CSS grid with optional GridItem spans.', importPath: '@tiag0ss/tsui', importNames: ['Grid', 'GridItem', 'Paper'], usage: `<Grid columns={3} gap={3}>\n  <GridItem span={2}>\n    <Paper>Grid span 2</Paper>\n  </GridItem>\n  <GridItem span={1}>\n    <Paper elevation={2}>Paper</Paper>\n  </GridItem>\n</Grid>` },
  { id: 'masonry', title: 'Masonry', group: 'Layout', summary: 'Column masonry for uneven blocks.', importPath: '@tiag0ss/tsui', importNames: ['Masonry', 'Card'], usage: `<Masonry columns={3}>\n  <Card>Short</Card>\n  <Card>Taller masonry block with extra copy so the columns stagger.</Card>\n  <Card>Another card</Card>\n</Masonry>` },
  { id: 'paper', title: 'Paper', group: 'Layout', summary: 'Elevated surface.', importPath: '@tiag0ss/tsui', importNames: ['Paper'], usage: `<Paper elevation={2}>Paper</Paper>` },
  { id: 'divider', title: 'Divider', group: 'Layout', summary: 'Horizontal or vertical rule.', importPath: '@tiag0ss/tsui', importNames: ['Divider'], usage: `<p>Above</p>\n<Divider />\n<p>Below</p>` },
  { id: 'bar', title: 'Bar', group: 'Layout', summary: 'Compact header or footer strip with start, middle, and end slots.', importPath: '@tiag0ss/tsui', importNames: ['Bar', 'Button'], usage: `<Bar start="Inbox" middle="12 items" end={<Button size="sm">New</Button>} />` },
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
    importNames: ['PageStickyActions', 'Button'],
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

  { id: 'mermaid-lightbox', title: 'Mermaid lightbox', group: 'Overlays', summary: 'Full-screen diagram preview with fit, pan, and zoom.', importPath: '@tiag0ss/tsui', importNames: ['MermaidLightbox', 'Button'], usage: `const diagram = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 80"><rect x="8" y="16" width="100" height="48" rx="8" fill="#0d9488"/><text x="28" y="46" fill="white">Tokens</text><path d="M108 40 H172" stroke="#94a3b8" stroke-width="2"/><rect x="172" y="16" width="100" height="48" rx="8" fill="#0369a1"/><text x="196" y="46" fill="white">Forms</text></svg>';\nconst [svg, setSvg] = useState(null);\n<Button onClick={() => setSvg(diagram)}>Open diagram</Button>\n<MermaidLightbox svgHtml={svg} onClose={() => setSvg(null)} />` },

  { id: 'bar-chart', title: 'Bar chart', group: 'Data display', summary: 'Bar chart with axes and optional wheel zoom.', importPath: '@tiag0ss/tsui', importNames: ['BarChart'], usage: `const chart = [\n  { label: 'Mon', value: 8 },\n  { label: 'Tue', value: 12 },\n  { label: 'Wed', value: 7 },\n  { label: 'Thu', value: 15 },\n  { label: 'Fri', value: 11 },\n];\n<BarChart data={chart} />` },
  { id: 'line-chart', title: 'Line chart', group: 'Data display', summary: 'Line chart with one or more series.', importPath: '@tiag0ss/tsui', importNames: ['LineChart'], usage: `const chart = [\n  { label: 'Mon', value: 8 },\n  { label: 'Tue', value: 12 },\n  { label: 'Wed', value: 7 },\n  { label: 'Thu', value: 15 },\n  { label: 'Fri', value: 11 },\n];\n<LineChart\n  categories={chart.map((item) => item.label)}\n  series={[\n    { label: 'Open', values: chart.map((item) => item.value) },\n    { label: 'Closed', values: [3, 5, 4, 6, 8] },\n  ]}\n/>` },
  { id: 'area-chart', title: 'Area chart', group: 'Data display', summary: 'Filled line chart.', importPath: '@tiag0ss/tsui', importNames: ['AreaChart'], usage: `const chart = [\n  { label: 'Mon', value: 8 },\n  { label: 'Tue', value: 12 },\n  { label: 'Wed', value: 7 },\n  { label: 'Thu', value: 15 },\n  { label: 'Fri', value: 11 },\n];\n<AreaChart data={chart} />` },
  { id: 'scatter-chart', title: 'Scatter chart', group: 'Data display', summary: 'Scatter plot of x/y points.', importPath: '@tiag0ss/tsui', importNames: ['ScatterChart'], usage: `const chart = [\n  { label: 'Mon', value: 8 },\n  { label: 'Tue', value: 12 },\n  { label: 'Wed', value: 7 },\n  { label: 'Thu', value: 15 },\n  { label: 'Fri', value: 11 },\n];\n<ScatterChart data={chart.map((item, index) => ({ x: index + 1, y: item.value, label: item.label }))} />` },
  { id: 'pie-chart', title: 'Pie chart', group: 'Data display', summary: 'Pie chart with a legend.', importPath: '@tiag0ss/tsui', importNames: ['PieChart'], usage: `const chart = [\n  { label: 'Mon', value: 8 },\n  { label: 'Tue', value: 12 },\n  { label: 'Wed', value: 7 },\n  { label: 'Thu', value: 15 },\n  { label: 'Fri', value: 11 },\n];\n<PieChart data={chart.slice(0, 3)} />` },
  { id: 'radar-chart', title: 'Radar chart', group: 'Data display', summary: 'Radar chart for comparing several metrics.', importPath: '@tiag0ss/tsui', importNames: ['RadarChart'], usage: `<RadarChart\n  categories={['Speed', 'Quality', 'Docs', 'Support', 'Themes']}\n  series={[\n    { label: 'TSUI', values: [8, 9, 7, 6, 9] },\n    { label: 'Target', values: [7, 8, 8, 7, 8] },\n  ]}\n/>` },
  { id: 'heatmap-chart', title: 'Heatmap', group: 'Data display', summary: 'Heatmap of values across two categorical axes.', importPath: '@tiag0ss/tsui', importNames: ['HeatmapChart'], usage: `<HeatmapChart\n  data={[\n    { x: 'Mon', y: 'Open', value: 4 },\n    { x: 'Tue', y: 'Open', value: 7 },\n    { x: 'Wed', y: 'Open', value: 3 },\n    { x: 'Mon', y: 'Closed', value: 2 },\n    { x: 'Tue', y: 'Closed', value: 5 },\n    { x: 'Wed', y: 'Closed', value: 6 },\n  ]}\n/>` },
  { id: 'gauge-chart', title: 'Gauge', group: 'Data display', summary: 'Semicircle gauge for a single value.', importPath: '@tiag0ss/tsui', importNames: ['GaugeChart'], usage: `<GaugeChart value={72} label="Coverage" />` },

  { id: 'input-mask', title: 'Input mask', group: 'Inputs', summary: 'Text field that keeps a fixed pattern such as a date or phone number.', importPath: '@tiag0ss/tsui', importNames: ['InputMask'], usage: `const [value, setValue] = useState('');\n<InputMask mask="99/99/9999" value={value} onChange={setValue} placeholder="__/__/____" />`, props: [{ name: 'mask', type: 'string', description: '9 digit, a letter, * alphanumeric. Other characters are literals.' }, { name: 'value', type: 'string', description: 'Unmasked value by default.' }, { name: 'onChange', type: '(value: string, masked: string) => void', description: 'Called with the unmasked and masked strings.' }] },
  { id: 'input-otp', title: 'Input OTP', group: 'Inputs', summary: 'One-time code field with one cell per digit.', importPath: '@tiag0ss/tsui', importNames: ['InputOtp'], usage: `const [code, setCode] = useState('');\n<InputOtp value={code} onChange={setCode} />` },
  { id: 'knob', title: 'Knob', group: 'Inputs', summary: 'Circular numeric selector.', importPath: '@tiag0ss/tsui', importNames: ['Knob'], usage: `const [value, setValue] = useState(42);\n<Knob value={value} onChange={setValue} />` },
  { id: 'float-label', title: 'Float label', group: 'Inputs', summary: 'Label that sits in the field and moves above the value when the field is focused or filled. Works with text, selects, multi select, multi input, dates, and search.', importPath: '@tiag0ss/tsui', importNames: ['FloatLabel', 'InsetLabel', 'TextBox', 'TextArea', 'SearchableSelect', 'SearchableMultiSelect', 'MultiInput', 'DatePicker', 'Search'], usage: `const [user, setUser] = useState('');\nconst [notes, setNotes] = useState('');\nconst [role, setRole] = useState('');\nconst [roles, setRoles] = useState<Array<string | number>>([]);\nconst [people, setPeople] = useState<string[]>([]);\nconst [date, setDate] = useState('');\nconst [query, setQuery] = useState('');\nconst options = [\n  { value: 'owner', label: 'Owner' },\n  { value: 'editor', label: 'Editor' },\n];\n<FloatLabel label="Username" htmlFor="float-user">\n  <TextBox id="float-user" placeholder=" " value={user} onChange={(event) => setUser(event.target.value)} />\n</FloatLabel>\n<FloatLabel label="Notes" htmlFor="float-notes">\n  <TextArea id="float-notes" placeholder=" " value={notes} onChange={(event) => setNotes(event.target.value)} />\n</FloatLabel>\n<FloatLabel label="Role" htmlFor="float-role">\n  <SearchableSelect value={role} onChange={setRole} options={options} />\n</FloatLabel>\n<FloatLabel label="Roles" htmlFor="float-roles">\n  <SearchableMultiSelect values={roles} onChange={setRoles} options={options} />\n</FloatLabel>\n<FloatLabel label="People" htmlFor="float-people">\n  <MultiInput tokens={people} onTokensChange={setPeople} suggestions={['Ada', 'Alan', 'Grace']} />\n</FloatLabel>\n<FloatLabel label="Date" htmlFor="float-date">\n  <DatePicker id="float-date" value={date} onChange={setDate} placeholder=" " />\n</FloatLabel>\n<FloatLabel label="Search" htmlFor="float-search">\n  <Search value={query} onChange={setQuery} />\n</FloatLabel>\n<InsetLabel label="Email" htmlFor="inset-email">\n  <TextBox id="inset-email" defaultValue="ada@example.com" />\n</InsetLabel>`, props: [{ name: 'label', type: 'ReactNode', description: 'Floating label text.' }, { name: 'htmlFor', type: 'string', description: 'Id of the nested field.' }, { name: 'variant', type: "'over' | 'in' | 'on'", defaultValue: "'over'", description: 'over floats inside the field, in stays inset, on sits on the border.' }, { name: 'children', type: 'ReactNode', description: 'The field. Text fields can use placeholder=" " so the empty label stays readable.' }], notes: ['Float label fields are slightly taller than a standard control so the raised label sits above the value. The field keeps that height when empty, focused, or filled. Selects, multi select, and multi input hide their empty prompt while the floating label is visible.'] },
  { id: 'key-filter', title: 'Key filter', group: 'Inputs', summary: 'Blocks keystrokes that do not match a pattern.', importPath: '@tiag0ss/tsui', importNames: ['useKeyFilter', 'TextBox'], usage: `const digits = useKeyFilter('int');\n<TextBox {...digits} placeholder="Digits only" />`, props: [{ name: 'pattern', type: 'KeyFilterPattern', description: 'Preset or regular expression of allowed characters, such as int, num, or alpha.' }] },
  { id: 'input-group', title: 'Input group', group: 'Inputs', summary: 'Input with leading or trailing addons.', importPath: '@tiag0ss/tsui', importNames: ['InputGroup', 'InputGroupAddon', 'TextBox'], usage: `<InputGroup>\n  <InputGroupAddon>https://</InputGroupAddon>\n  <TextBox placeholder="website" />\n  <InputGroupAddon>.com</InputGroupAddon>\n</InputGroup>` },
  { id: 'multi-date-picker', title: 'Multi date picker', group: 'Inputs', summary: 'Pick several separate ISO dates in one field.', importPath: '@tiag0ss/tsui', importNames: ['MultiDatePicker'], usage: `const [dates, setDates] = useState(['2026-12-20']);\n<MultiDatePicker values={dates} onChange={setDates} />` },

  { id: 'data-view', title: 'Data view', group: 'Data display', summary: 'Same collection in list or grid layout, with pagination.', importPath: '@tiag0ss/tsui', importNames: ['DataView', 'Card'], usage: `<DataView\n  items={[\n    { id: '1', name: 'Docs', role: 'Library' },\n    { id: '2', name: 'Boards', role: 'Kanban' },\n    { id: '3', name: 'Gantt', role: 'Plan' },\n    { id: '4', name: 'Theme', role: 'Tokens' },\n  ]}\n  pageSize={3}\n  renderItem={(item, layout) => (\n    <Card>\n      <strong>{item.name}</strong>\n      <p>{layout === 'grid' ? item.role : \`\${item.role} surface\`}</p>\n    </Card>\n  )}\n/>` },
  { id: 'order-list', title: 'Order list', group: 'Data display', summary: 'Reorder items with buttons or drag and drop.', importPath: '@tiag0ss/tsui', importNames: ['OrderList'], usage: `const [items, setItems] = useState([\n  { id: '1', label: 'Inbox' },\n  { id: '2', label: 'Archive' },\n  { id: '3', label: 'Drafts' },\n]);\n<OrderList items={items} onChange={setItems} />` },
  { id: 'organization-chart', title: 'Organization chart', group: 'Data display', summary: 'Hierarchical chart with selection and collapse.', importPath: '@tiag0ss/tsui', importNames: ['OrganizationChart'], usage: `const [id, setId] = useState('ceo');\n<OrganizationChart\n  selectedId={id}\n  onSelect={setId}\n  nodes={[{\n    id: 'ceo',\n    label: 'Ada Lovelace',\n    title: 'Chief Executive',\n    children: [\n      {\n        id: 'eng',\n        label: 'Alan Turing',\n        title: 'Engineering',\n        children: [\n          { id: 'fe', label: 'Grace Hopper', title: 'Frontend' },\n          { id: 'be', label: 'Ken Thompson', title: 'Backend' },\n          { id: 'qa', label: 'Margaret Hamilton', title: 'Quality' },\n        ],\n      },\n      {\n        id: 'des',\n        label: 'Susan Kare',\n        title: 'Design',\n        children: [{ id: 'ux', label: 'Don Norman', title: 'Research' }],\n      },\n      { id: 'ops', label: 'Radia Perlman', title: 'Operations' },\n    ],\n  }]}\n/>`, props: [{ name: 'nodes', type: 'OrgNode[]', description: 'Tree of people or roles. Each node has id, label, optional title, and children.' }, { name: 'selectedId', type: 'string', description: 'Currently selected node.' }, { name: 'onSelect', type: '(id: string) => void', description: 'Called when a card is clicked.' }], notes: ['Connectors follow the tree. Collapse a branch with the control under a parent card.'] },
  { id: 'meter-group', title: 'Meter group', group: 'Data display', summary: 'Several measurements on one track.', importPath: '@tiag0ss/tsui', importNames: ['MeterGroup'], usage: `<MeterGroup\n  items={[\n    { label: 'Apps', value: 24, color: '#0d9488' },\n    { label: 'Media', value: 18, color: '#2563eb' },\n    { label: 'System', value: 12, color: '#d97706' },\n  ]}\n/>` },
  { id: 'inplace', title: 'Inplace', group: 'Data display', summary: 'Shows a value and switches to edit on click.', importPath: '@tiag0ss/tsui', importNames: ['Inplace', 'TextBox'], usage: `const [name, setName] = useState('Ada Lovelace');\n<Inplace display={name}>\n  <TextBox value={name} onChange={(event) => setName(event.target.value)} />\n</Inplace>`, notes: ['Click the value to edit. Click outside, Escape, or Enter returns to the display.'] },
  { id: 'terminal', title: 'Terminal', group: 'Data display', summary: 'Command log with prompt, history, and responses.', importPath: '@tiag0ss/tsui', importNames: ['Terminal'], usage: `<Terminal onCommand={(command) => (command === 'help' ? 'Commands: help, ping' : command === 'ping' ? 'pong' : \`Unknown: \${command}\`)} />` },

  { id: 'scroll-area', title: 'Scroll area', group: 'Layout', summary: 'Scrollable region with a thin themed scrollbar.', importPath: '@tiag0ss/tsui', importNames: ['ScrollArea'], usage: `<ScrollArea height={140}>\n  {Array.from({ length: 12 }, (_, index) => (\n    <p key={index}>Scrollable row {index + 1}</p>\n  ))}\n</ScrollArea>` },
  { id: 'animate-on-scroll', title: 'Animate on scroll', group: 'Layout', summary: 'Fades or rises content when it enters the viewport.', importPath: '@tiag0ss/tsui', importNames: ['AnimateOnScroll', 'ScrollArea', 'Card'], usage: `<ScrollArea height={220}>\n  <p>Scroll to reveal the cards.</p>\n  <div style={{ height: 180 }} />\n  <AnimateOnScroll>\n    <Card>This card rises into view.</Card>\n  </AnimateOnScroll>\n  <div style={{ height: 80 }} />\n  <AnimateOnScroll animation="fade">\n    <Card>This card fades in and stays visible.</Card>\n  </AnimateOnScroll>\n</ScrollArea>`, notes: ['The animation runs once when the content enters the nearest scroll area or the viewport.', 'Set once={false} to hide the content again after it leaves.'] },

  { id: 'compare', title: 'Compare', group: 'Data display', summary: 'Compare two images with a slider.', importPath: '@tiag0ss/tsui', importNames: ['Compare'], usage: `<Compare\n  before="https://picsum.photos/id/1015/800/360"\n  after="https://picsum.photos/id/1015/800/360"\n  beforeAlt="Colour photograph"\n  afterAlt="Black and white photograph"\n  afterStyle={{ filter: 'grayscale(1) contrast(1.08)' }}\n/>`, notes: ['Use the same scene for before and after so the slider reveals a real difference.'] },
  { id: 'focus-trap', title: 'Focus trap', group: 'Overlays', summary: 'Keeps Tab focus inside a region.', importPath: '@tiag0ss/tsui', importNames: ['FocusTrap', 'TextBox', 'Button'], usage: `<FocusTrap>\n  <TextBox placeholder="Name" />\n  <Button>Save</Button>\n</FocusTrap>` },
  { id: 'overlay-manager', title: 'Overlay manager', group: 'Overlays', summary: 'Open overlays imperatively from anywhere.', importPath: '@tiag0ss/tsui', importNames: ['createOverlayManager', 'Modal', 'Button'], usage: `const demoOverlay = createOverlayManager(({ title, onClose }) => (\n  <Modal open title={title} onClose={onClose}>Overlay opened from anywhere.</Modal>\n));\n\n<Button onClick={() => demoOverlay.open({ title: 'Saved' })}>Open overlay</Button>\n<demoOverlay.Viewport />`, props: [{ name: 'render', type: '(props) => ReactNode', description: 'Renders the overlay. Receives open, onClose, and the props passed to open().' }, { name: 'open', type: '(props, id?) => string', description: 'Opens an overlay and returns its id.' }, { name: 'close', type: '(id: string) => void', description: 'Closes one overlay.' }, { name: 'Viewport', type: 'component', description: 'Mount this once to render the open overlays.' }] },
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

const UNSORTED_GROUPS = new Set(['Getting started', 'Templates', 'Theme', 'Icons', 'Content']);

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
