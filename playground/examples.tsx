import { useMemo, useState, type ReactNode } from 'react';
import {
  Accordion,
  AppBar,
  AreaChart,
  AuthShell,
  Avatar,
  Backdrop,
  Badge,
  Banner,
  BarChart,
  BottomNavigation,
  Breadcrumbs,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  CheckboxGroup,
  Chip,
  ContextMenu,
  ClickAwayListener,
  DatePicker,
  DateTimeRangePicker,
  Divider,
  Drawer,
  DropdownMenu,
  EmptyState,
  Fab,
  Field,
  FilterToolbar,
  GaugeChart,
  Grid,
  GridItem,
  HeatmapChart,
  HeroBanner,
  Icon,
  IconButton,
  ImageLightbox,
  ImageList,
  InlineDateField,
  InlineTextField,
  LinearProgress,
  LineChart,
  Link,
  List,
  ListItem,
  ListItemButton,
  Masonry,
  Menubar,
  MessageBox,
  MermaidLightbox,
  Modal,
  NoSsr,
  NumberField,
  StatusText,
  Portal,
  PageStickyActions,
  PageStickyChrome,
  Pagination,
  Paper,
  PasswordInput,
  PieChart,
  Popover,
  PromptModal,
  RadarChart,
  RadioGroup,
  Rating,
  ScatterChart,
  Scheduler,
  ScrollToTopButton,
  showMessageBox,
  SearchableMultiSelect,
  SearchableSelect,
  Skeleton,
  Slider,
  SpeedDial,
  Spinner,
  Stack,
  Stepper,
  Switch,
  THEME_PALETTES,
  TabPanel,
  Table,
  Tabs,
  TextArea,
  TextBox,
  TimePicker,
  TimeRangePicker,
  ThemeModePicker,
  ThemePalettePicker,
  ColorVisionPicker,
  Timeline,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
  TransferList,
  TreeView,
  Typography,
  WhatsNewModal,
  useMediaQuery,
  useTheme,
  useToast,
  type TableColumn,
} from '@tiag0ss/tsui';
import { GanttChart, type GanttItem } from '@tiag0ss/tsui/gantt';
import { KanbanBoard, type KanbanItem } from '@tiag0ss/tsui/kanban';
import { MarkdownEditor, MarkdownPreview } from '@tiag0ss/tsui/markdown';
import { CATALOG, catalogGroups, pagesInGroup } from './catalog';
import { TEMPLATES } from './templates';
import { EXTRA_EXAMPLES } from './examplesExtra';

export const SAMPLE_MD = `---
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
`;

type Person = { id: string; name: string; role: string; score: number };

const PEOPLE: Person[] = [
  { id: '1', name: 'Ada Lovelace', role: 'Editor', score: 96 },
  { id: '2', name: 'Grace Hopper', role: 'Admin', score: 91 },
  { id: '3', name: 'Alan Turing', role: 'Viewer', score: 88 },
  { id: '4', name: 'Katherine Johnson', role: 'Editor', score: 94 },
  { id: '5', name: 'Margaret Hamilton', role: 'Admin', score: 97 },
  { id: '6', name: 'Radia Perlman', role: 'Editor', score: 90 },
  { id: '7', name: 'Barbara Liskov', role: 'Viewer', score: 86 },
  { id: '8', name: 'Donald Knuth', role: 'Admin', score: 99 },
];

const COLUMNS: Array<TableColumn<Person>> = [
  { id: 'name', header: 'Name', accessor: (row) => row.name, sortValue: (row) => row.name, editable: true, editValue: (row) => row.name },
  { id: 'role', header: 'Role', accessor: (row) => row.role, sortValue: (row) => row.role },
  { id: 'score', header: 'Score', accessor: (row) => row.score, sortValue: (row) => row.score, align: 'right', editable: true, editValue: (row) => String(row.score) },
];

function Demo({ children }: { children: ReactNode }) {
  return <div className="pg-demo">{children}</div>;
}

const OVERVIEW_FEATURES = [
  { id: 'installation', title: 'Installation', text: 'Install the package, import styles, and wrap the tree in ThemeProvider.' },
  { id: 'theme', title: 'Theme', text: 'Switch mode, palette, and color-vision preferences from one provider.' },
  { id: 'icons', title: 'Icons', text: 'Search the Lucide icon list by name and copy a glyph for Icon.' },
  { id: 'markdown', title: 'Markdown', text: 'Edit and render GFM, callouts, math, and Mermaid diagrams.' },
  { id: 'kanban', title: 'Kanban', text: 'Move cards across columns with filters and a column picker.' },
  { id: 'gantt', title: 'Gantt', text: 'Plan grouped work on a day, week, or month scale.' },
  { id: 'bar-chart', title: 'Charts', text: 'Bar, line, area, scatter, pie, radar, heatmap, and gauge charts.' },
  { id: 'mcp', title: 'MCP', text: 'Local stdio server that exposes TSUI docs to an AI client.' },
];

function OverviewExample({ navigate }: { navigate: (id: string) => void }) {
  const groups = catalogGroups().filter((section) => section.group !== 'Getting started');
  const pageCount = CATALOG.filter((entry) => !entry.index && !entry.hidden).length;

  return (
    <div className="pg-overview">
      <HeroBanner
        title="TSUI"
        subtitle="A React component library with themes, forms, overlays, Markdown, boards, and a local MCP server. Every public surface has usage, props, and a live example."
        actions={
          <>
            <Button onClick={() => navigate('installation')}>Get started</Button>
            <Button variant="secondary" onClick={() => navigate('templates')}>
              Browse templates
            </Button>
            <Button variant="ghost" onClick={() => navigate('button')}>
              Browse components
            </Button>
            <Button variant="ghost" onClick={() => navigate('theme')}>
              Open theme
            </Button>
          </>
        }
      />

      <div className="pg-grid pg-grid-4">
        <Paper className="pg-stat">
          <span className="pg-muted">Documented pages</span>
          <strong>{pageCount}</strong>
        </Paper>
        <Paper className="pg-stat">
          <span className="pg-muted">Palettes</span>
          <strong>{THEME_PALETTES.length}</strong>
        </Paper>
        <Paper className="pg-stat">
          <span className="pg-muted">Theme modes</span>
          <strong>3</strong>
        </Paper>
        <Paper className="pg-stat">
          <span className="pg-muted">Menu groups</span>
          <strong>{groups.length}</strong>
        </Paper>
      </div>

      <section className="pg-overview-section">
        <Typography variant="h4">Start here</Typography>
        <div className="pg-grid pg-grid-3">
          <Paper>
            <Typography variant="overline">1</Typography>
            <strong>Install</strong>
            <p className="pg-muted">Add @tiag0ss/tsui, import the compiled CSS, and wrap the app in ThemeProvider.</p>
            <Button size="sm" variant="secondary" onClick={() => navigate('installation')}>
              Installation
            </Button>
          </Paper>
          <Paper>
            <Typography variant="overline">2</Typography>
            <strong>Pick a surface</strong>
            <p className="pg-muted">Open a component page for the import path, usage snippet, props, and a live example.</p>
            <Button size="sm" variant="secondary" onClick={() => navigate('inputs')}>
              Inputs
            </Button>
          </Paper>
          <Paper>
            <Typography variant="overline">3</Typography>
            <strong>Match the product</strong>
            <p className="pg-muted">Choose a palette, then pass translated labels from the host app when needed.</p>
            <Button size="sm" variant="secondary" onClick={() => navigate('theme')}>
              Theme
            </Button>
          </Paper>
        </div>
      </section>

      <section className="pg-overview-section">
        <Typography variant="h4">Live sample</Typography>
        <div className="pg-demo pg-overview-sample">
          <div className="pg-row">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Chip label="Docs" selected />
            <Chip label="Library" />
            <StatusText state="success">Ready</StatusText>
            <StatusText state="warning">Review</StatusText>
          </div>
          <LinearProgress value={68} />
          <Banner>Browse the menu by type, search for a component name such as FilterToolbar, or open the MCP page for the local docs server.</Banner>
        </div>
      </section>

      <section className="pg-overview-section">
        <Typography variant="h4">Browse by type</Typography>
        <div className="pg-grid pg-grid-3">
          {groups.map((section) => {
            const indexItem = section.items.find((item) => item.index);
            const target = indexItem ?? section.items[0];
            const count = section.group === 'Templates' ? TEMPLATES.length : section.items.filter((item) => !item.index).length;
            const countLabel =
              section.group === 'Templates'
                ? `${count} templates`
                : count === 1
                  ? '1 page'
                  : `${count} pages`;
            return (
              <button key={section.group} type="button" className="pg-type-card" onClick={() => navigate(target.id)}>
                <strong>{section.group}</strong>
                <span className="pg-muted">{indexItem?.summary ?? target.summary}</span>
                <span className="pg-type-count">{countLabel}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="pg-overview-section">
        <Typography variant="h4">Featured surfaces</Typography>
        <div className="pg-grid pg-grid-3">
          {OVERVIEW_FEATURES.map((item) => (
            <button key={item.id} type="button" className="pg-type-card" onClick={() => navigate(item.id)}>
              <strong>{item.title}</strong>
              <span className="pg-muted">{item.text}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="pg-overview-section">
        <Typography variant="h4">Quick start</Typography>
        <pre className="pg-code">
          <code>{`npm install @tiag0ss/tsui

import { Button, ThemeProvider } from '@tiag0ss/tsui';
import '@tiag0ss/tsui/styles.css';

export function App() {
  return (
    <ThemeProvider>
      <Button>Save</Button>
    </ThemeProvider>
  );
}`}</code>
        </pre>
      </section>
    </div>
  );
}

function InstallationExample() {
  return (
    <Demo>
      <Button>Save</Button>
    </Demo>
  );
}

const MCP_TOOLS = [
  { id: 'list_components', tool: 'list_components', purpose: 'List documentation pages, optionally by group.' },
  { id: 'search_docs', tool: 'search_docs', purpose: 'Search by name, id, group, summary, or import.' },
  { id: 'get_component_docs', tool: 'get_component_docs', purpose: 'Return usage, props, notes, and the import path.' },
  { id: 'get_guidelines', tool: 'get_guidelines', purpose: 'Return installation, theme, styles, labels, exports, Markdown, boards, or MCP guidance.' },
];

function McpExample() {
  return (
    <Demo>
      <Stack gap={3}>
        <Banner>Add @tiag0ss/tsui-mcp to the editor MCP config. The client starts the process with npx. No hosted endpoint is required.</Banner>
        <Table
          columns={[
            { id: 'tool', header: 'Tool', accessor: (row) => <code>{row.tool}</code> },
            { id: 'purpose', header: 'Purpose', accessor: (row) => row.purpose },
          ]}
          rows={MCP_TOOLS}
        />
        <pre className="pg-code">
          <code>{`npx -y @tiag0ss/tsui-mcp`}</code>
        </pre>
      </Stack>
    </Demo>
  );
}

function ThemeExample() {
  const theme = useTheme();
  return (
    <Demo>
      <Stack gap={3}>
        <ThemeModePicker mode={theme.mode} onChange={theme.setMode} />
        <ThemePalettePicker palette={theme.palette} onChange={theme.setPalette} />
        <ColorVisionPicker mode={theme.colorVision} onChange={theme.setColorVision} />
      </Stack>
    </Demo>
  );
}

function GroupIndex({ group, navigate }: { group: string; navigate: (id: string) => void }) {
  const items = pagesInGroup(group);
  return (
    <div className="pg-grid pg-grid-2">
      {items.map((item) => (
        <button key={item.id} type="button" className="pg-type-card" onClick={() => navigate(item.id)}>
          <strong>{item.title}</strong>
          <span className="pg-muted">{item.summary}</span>
        </button>
      ))}
    </div>
  );
}

function ButtonExample() {
  const [loading, setLoading] = useState(false);
  return (
    <Demo>
      <div className="pg-row">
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
        </Button>
      </div>
    </Demo>
  );
}

function IconButtonExample() {
  return (
    <Demo>
      <div className="pg-row">
        <IconButton label="Search" icon={<Icon name="search" />} />
        <IconButton label="Close" icon={<Icon name="x" />} />
        <IconButton label="Settings" icon={<Icon name="settings" />} />
      </div>
    </Demo>
  );
}

function ButtonGroupExample() {
  return (
    <Demo>
      <ButtonGroup>
        <Button variant="secondary">Day</Button>
        <Button variant="secondary">Week</Button>
        <Button variant="secondary">Month</Button>
      </ButtonGroup>
    </Demo>
  );
}

function FabExample() {
  const { showToast } = useToast();
  return (
    <Demo>
      <div className="pg-fab-stage">
        <div>
          <strong>Inbox</strong>
          <p className="pg-muted">The floating action button stays over the content for the primary create action.</p>
        </div>
        <Fab anchor="end" label="Create" onClick={() => showToast({ message: 'Create action' })} />
      </div>
      <Fab variant="extended" label="New message" onClick={() => showToast({ message: 'New message' })} />
    </Demo>
  );
}

function SpeedDialExample() {
  const { showToast } = useToast();
  return (
    <Demo>
      <div className="pg-fab-stage">
        <div>
          <strong>Workspace</strong>
          <p className="pg-muted">Open the dial to reveal related actions above the floating button.</p>
        </div>
        <SpeedDial
          anchor="end"
          actions={[
            { id: 'note', label: 'Note', icon: <Icon name="square-pen" size={16} />, onClick: () => showToast({ message: 'Note' }) },
            { id: 'task', label: 'Task', icon: <Icon name="check" size={16} />, onClick: () => showToast({ message: 'Task' }) },
            { id: 'file', label: 'File', icon: <Icon name="file" size={16} />, onClick: () => showToast({ message: 'File' }) },
          ]}
        />
      </div>
    </Demo>
  );
}

function TextBoxExample() {
  const [email, setEmail] = useState('ada@example.com');
  const invalid = email.length > 0 && !email.includes('@');
  return (
    <Demo>
      <Field label="Email" htmlFor="doc-email" error={invalid ? 'Enter a valid email address.' : undefined}>
        <TextBox id="doc-email" type="email" value={email} invalid={invalid} onChange={(event) => setEmail(event.target.value)} />
      </Field>
    </Demo>
  );
}

function TextAreaExample() {
  const [notes, setNotes] = useState('Ship the docs with realistic copy.');
  return (
    <Demo>
      <TextArea rows={4} autoResize value={notes} onChange={(event) => setNotes(event.target.value)} />
    </Demo>
  );
}

function PasswordExample() {
  const [password, setPassword] = useState('');
  return (
    <Demo>
      <PasswordInput value={password} onChange={(event) => setPassword(event.target.value)} />
    </Demo>
  );
}

function NumberFieldExample() {
  const [qty, setQty] = useState(3);
  return (
    <Demo>
      <NumberField value={qty} onChange={setQty} min={0} max={12} />
    </Demo>
  );
}

function FieldExample() {
  return (
    <Demo>
      <Field label="Full name" htmlFor="doc-name" required hint="Shown on comments and assignments.">
        <TextBox id="doc-name" defaultValue="Ada Lovelace" />
      </Field>
    </Demo>
  );
}

function CheckboxExample() {
  return (
    <Demo>
      <CheckboxGroup>
        <Checkbox label="Comments" defaultChecked />
        <Checkbox label="Mentions" defaultChecked />
        <Checkbox label="Digest" />
      </CheckboxGroup>
    </Demo>
  );
}

function RadioExample() {
  const [plan, setPlan] = useState('team');
  return (
    <Demo>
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
      />
    </Demo>
  );
}

function SwitchExample() {
  const [digest, setDigest] = useState(false);
  return (
    <Demo>
      <Switch label="Weekly digest" checked={digest} onChange={(event) => setDigest(event.target.checked)} />
    </Demo>
  );
}

function SelectExample() {
  const [role, setRole] = useState('editor');
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('lis');
  const [cities, setCities] = useState(['lis']);
  return (
    <Demo>
      <Stack gap={4}>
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
        />
      </Stack>
    </Demo>
  );
}

function MultiSelectExample() {
  const [tags, setTags] = useState<Array<string | number>>(['ui', 'docs']);
  const [options, setOptions] = useState([
    { value: 'ui', label: 'UI' },
    { value: 'docs', label: 'Docs' },
    { value: 'infra', label: 'Infra' },
  ]);
  return (
    <Demo>
      <SearchableMultiSelect
        values={tags}
        onChange={setTags}
        allowCreate
        onCreateOption={(label) => {
          const value = label.toLowerCase().replace(/\s+/g, '-');
          setOptions((current) => (current.some((option) => option.value === value) ? current : [...current, { value, label }]));
          setTags((current) => (current.includes(value) ? current : [...current, value]));
        }}
        options={options}
      />
    </Demo>
  );
}

function SliderExample() {
  const [volume, setVolume] = useState(40);
  return (
    <Demo>
      <Slider label="Volume" value={volume} onChange={setVolume} />
    </Demo>
  );
}

function RatingExample() {
  const [score, setScore] = useState(4);
  return (
    <Demo>
      <Rating value={score} onChange={setScore} />
    </Demo>
  );
}

function ToggleButtonExample() {
  const [align, setAlign] = useState<string | string[]>('left');
  const [marks, setMarks] = useState<string | string[]>(['bold']);
  return (
    <Demo>
      <Stack gap={3}>
        <ToggleButtonGroup value={align} onChange={setAlign}>
          <ToggleButton value="left">Left</ToggleButton>
          <ToggleButton value="center">Center</ToggleButton>
          <ToggleButton value="right">Right</ToggleButton>
        </ToggleButtonGroup>
        <ToggleButtonGroup exclusive={false} value={marks} onChange={setMarks}>
          <ToggleButton value="bold">Bold</ToggleButton>
          <ToggleButton value="italic">Italic</ToggleButton>
        </ToggleButtonGroup>
      </Stack>
    </Demo>
  );
}

function ChipExample() {
  const [chips, setChips] = useState(['UI', 'Docs', 'Infra']);
  return (
    <Demo>
      <div className="pg-row">
        {chips.map((chip) => (
          <Chip key={chip} label={chip} onDelete={() => setChips((current) => current.filter((item) => item !== chip))} />
        ))}
        <Chip label="Selected" selected />
      </div>
    </Demo>
  );
}

function TransferListExample() {
  const [transfer, setTransfer] = useState({
    left: [
      { id: 'a', label: 'Alpha' },
      { id: 'b', label: 'Beta' },
    ],
    right: [{ id: 'c', label: 'Gamma' }],
  });
  return (
    <Demo>
      <p className="pg-muted">Click an item or drag it to the other list.</p>
      <TransferList left={transfer.left} right={transfer.right} onChange={setTransfer} />
    </Demo>
  );
}

function DatePickerExample() {
  const [date, setDate] = useState('2026-12-19');
  return (
    <Demo>
      <Stack gap={4}>
        <DatePicker value={date} onChange={setDate} />
        <DatePicker variant="field" value={date} onChange={setDate} />
        <DatePicker variant="calendar" value={date} onChange={setDate} />
        <p className="pg-muted">{date || 'Incomplete'}</p>
      </Stack>
    </Demo>
  );
}

function TimePickerExample() {
  const [time, setTime] = useState('09:30');
  const [hour12, setHour12] = useState(false);
  return (
    <Demo>
      <Stack gap={4}>
        <TimePicker value={time} onChange={setTime} />
        <TimePicker variant="native" value={time} onChange={setTime} />
        <div className="pg-row">
          <Button size="sm" variant={hour12 ? 'secondary' : 'primary'} onClick={() => setHour12(false)}>
            24H
          </Button>
          <Button size="sm" variant={hour12 ? 'primary' : 'secondary'} onClick={() => setHour12(true)}>
            12H
          </Button>
        </div>
        <TimePicker variant="clock" value={time} onChange={setTime} hour12={hour12} />
        <TimePicker variant="digital" value={time} onChange={setTime} />
        <p className="pg-muted">{time || 'Incomplete'}</p>
      </Stack>
    </Demo>
  );
}

function TimeRangeExample() {
  const [range, setRange] = useState({ start: '09:00', end: '17:30' });
  return (
    <Demo>
      <TimeRangePicker start={range.start} end={range.end} onChange={setRange} />
    </Demo>
  );
}

function DateTimeRangeExample() {
  const [range, setRange] = useState({
    startDate: '2026-12-18',
    startTime: '09:00',
    endDate: '2026-12-22',
    endTime: '17:30',
  });
  return (
    <Demo>
      <DateTimeRangePicker {...range} onChange={setRange} />
      <p className="pg-muted">
        {range.startDate} {range.startTime} → {range.endDate} {range.endTime}
      </p>
    </Demo>
  );
}

function InlineFieldsExample() {
  const [name, setName] = useState('Ada Lovelace');
  const [due, setDue] = useState('2026-12-22');
  return (
    <Demo>
      <div className="pg-row">
        <InlineTextField value={name} onChange={(event) => setName(event.target.value)} />
        <InlineDateField value={due} onChange={(event) => setDue(event.target.value)} />
      </div>
    </Demo>
  );
}

function TypographyExample() {
  return (
    <Demo>
      <Stack gap={2}>
        <Typography variant="h2">Heading</Typography>
        <Typography>Body copy for documentation and product screens.</Typography>
        <Typography variant="caption">Caption</Typography>
        <Typography variant="overline">Overline</Typography>
      </Stack>
    </Demo>
  );
}

function BadgeExample() {
  return (
    <Demo>
      <div className="pg-row">
        <Badge>Default</Badge>
        <Badge color="#0d9488">Accent</Badge>
      </div>
    </Demo>
  );
}

function AvatarExample() {
  return (
    <Demo>
      <div className="pg-row">
        <Avatar name="Ada Lovelace" />
        <Avatar name="Grace Hopper" size="lg" />
        <Avatar userId="ada" name="Ada Lovelace" />
      </div>
    </Demo>
  );
}

function ListExample() {
  return (
    <Demo>
      <List>
        <ListItem secondary="Owner" leading={<Avatar name="Ada Lovelace" size="sm" />}>
          Ada Lovelace
        </ListItem>
        <ListItemButton selected>Assigned to me</ListItemButton>
        <ListItemButton>Unassigned</ListItemButton>
      </List>
    </Demo>
  );
}

function TableExample() {
  const [rows, setRows] = useState(PEOPLE);
  const [teams, setTeams] = useState(TEAMS);
  return (
    <Demo>
      <Stack gap={4}>
        <Table columns={COLUMNS} rows={PEOPLE} selectable growing growStep={4} densityControl columnPicker persistKey="docs-table" />
        <Table
          columns={[
            { ...COLUMNS[0]!, pin: 'left', width: '12rem', sortValue: (row) => row.name },
            { ...COLUMNS[1]!, sortValue: (row) => row.role },
            { ...COLUMNS[2]!, sortValue: (row) => row.score },
          ]}
          rows={rows}
          searchable
          getSearchText={(row) => `${row.name} ${row.role}`}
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
          getSearchText={(row) => `${row.name} ${row.role}`}
          aggregations={{ score: 'sum' }}
          onRowsChange={setTeams}
          persistKey="docs-table-tree"
        />
      </Stack>
    </Demo>
  );
}

type TeamRow = { id: string; name: string; role: string; score: number; children?: TeamRow[] };

const TEAMS: TeamRow[] = [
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
];

function TreeViewExample() {
  const [selectedId, setSelectedId] = useState('readme');
  return (
    <Demo>
      <TreeView
        selectedId={selectedId}
        onSelect={setSelectedId}
        defaultExpandedIds={['docs', 'api']}
        nodes={[
          {
            id: 'docs',
            label: 'Docs',
            children: [
              { id: 'readme', label: 'README' },
              { id: 'api', label: 'API', children: [{ id: 'table', label: 'Table' }] },
            ],
          },
          { id: 'src', label: 'src', children: [{ id: 'index', label: 'index.ts' }] },
        ]}
      />
    </Demo>
  );
}

function AccordionExample() {
  return (
    <Demo>
      <Accordion
        items={[
          { id: '1', title: 'Tokens', content: 'Palettes, radii, and control height.' },
          { id: '2', title: 'Overlays', content: 'Modal, drawer, popover, and menus.' },
        ]}
      />
    </Demo>
  );
}

function ImageListExample() {
  const images = useMemo(
    () => [
      { id: '1', src: 'https://picsum.photos/id/1015/400/240', alt: 'River', title: 'River' },
      { id: '2', src: 'https://picsum.photos/id/1016/400/240', alt: 'Canyon', title: 'Canyon' },
      { id: '3', src: 'https://picsum.photos/id/1025/400/240', alt: 'Dog', title: 'Dog' },
    ],
    []
  );
  return (
    <Demo>
      <ImageList items={images} />
    </Demo>
  );
}

function BannerExample() {
  return (
    <Demo>
      <Stack gap={2}>
        <Banner tone="info">Informational banner</Banner>
        <Banner tone="success">Build succeeded.</Banner>
        <Banner tone="warn">Dark palette still needs a visual pass.</Banner>
        <Banner tone="error">Upload callback is missing in this host.</Banner>
      </Stack>
    </Demo>
  );
}

function ToastExample() {
  const { showToast } = useToast();
  return (
    <Demo>
      <div className="pg-row">
        <Button onClick={() => showToast({ title: 'Saved', message: 'Profile updated.', tone: 'success' })}>Success toast</Button>
        <Button variant="danger" onClick={() => showToast({ message: 'Could not reach the server.', tone: 'error' })}>
          Error toast
        </Button>
      </div>
    </Demo>
  );
}

function TooltipExample() {
  return (
    <Demo>
      <div className="pg-row">
        <Tooltip label="Copy public URL">
          <Button variant="secondary">Hover me</Button>
        </Tooltip>
        <Tooltip label="Opens below" placement="bottom">
          <Button variant="ghost">Bottom</Button>
        </Tooltip>
      </div>
    </Demo>
  );
}

function SpinnerExample() {
  return (
    <Demo>
      <Spinner />
    </Demo>
  );
}

function ProgressExample() {
  return (
    <Demo>
      <Stack gap={3}>
        <LinearProgress />
        <LinearProgress value={64} />
      </Stack>
    </Demo>
  );
}

function SkeletonExample() {
  return (
    <Demo>
      <div className="pg-row">
        <Skeleton variant="circular" width={40} height={40} />
        <Skeleton variant="text" width="40%" />
        <Skeleton variant="rect" width={120} height={48} />
      </div>
    </Demo>
  );
}

function EmptyStateExample() {
  return (
    <Demo>
      <EmptyState title="No archived boards" message="Archived Kanban boards will show up here." primaryAction={{ label: 'Create board', onClick: () => undefined }} />
    </Demo>
  );
}

function SidebarExample() {
  return (
    <Demo>
      <p className="pg-muted">The docs menu on the left is a live Sidebar. Unpin it to collapse to a rail, then hover to expand.</p>
    </Demo>
  );
}

function AppBarExample() {
  return (
    <Demo>
      <AppBar title="Workspace" trailing={<Button size="sm">Share</Button>} position="static" />
    </Demo>
  );
}

function BreadcrumbsExample() {
  return (
    <Demo>
      <Breadcrumbs
        items={[
          { id: 'lib', label: 'Library', onClick: () => undefined },
          { id: 'docs', label: 'Docs' },
        ]}
      />
    </Demo>
  );
}

function PaginationExample() {
  const [page, setPage] = useState(1);
  return (
    <Demo>
      <Pagination page={page} count={4} onChange={setPage} />
    </Demo>
  );
}

function StepperExample() {
  const [step, setStep] = useState(1);
  return (
    <Demo>
      <Stepper
        activeStep={step}
        onStepClick={setStep}
        steps={[
          { id: 'a', label: 'Details' },
          { id: 'b', label: 'Review' },
          { id: 'c', label: 'Publish', optional: 'Optional' },
        ]}
      />
    </Demo>
  );
}

function TabsExample() {
  const [tab, setTab] = useState('one');
  return (
    <Demo>
      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'one', label: 'Overview' },
          { id: 'two', label: 'Activity' },
          { id: 'docs', label: 'Docs', href: '#/overview' },
        ]}
      />
      <TabPanel value="one" active={tab}>
        Overview panel
      </TabPanel>
      <TabPanel value="two" active={tab}>
        Activity panel
      </TabPanel>
    </Demo>
  );
}

function BottomNavigationExample() {
  const [bottom, setBottom] = useState('home');
  return (
    <Demo>
      <BottomNavigation
        value={bottom}
        onChange={setBottom}
        items={[
          { id: 'home', label: 'Home' },
          { id: 'search', label: 'Search' },
          { id: 'me', label: 'Profile' },
        ]}
      />
    </Demo>
  );
}

function MenubarExample() {
  return (
    <Demo>
      <Menubar
        menus={[
          { id: 'file', label: 'File', items: [{ id: 'new', label: 'New' }, { id: 'save', label: 'Save' }] },
          { id: 'edit', label: 'Edit', items: [{ id: 'undo', label: 'Undo' }] },
        ]}
      />
    </Demo>
  );
}

function DropdownExample() {
  const { showToast } = useToast();
  return (
    <Demo>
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
      />
    </Demo>
  );
}

function LinkExample() {
  return (
    <Demo>
      <Link href="https://example.com">Example link</Link>
    </Demo>
  );
}

function CardExample() {
  return (
    <Demo>
      <Card>
        <Typography variant="h4">Profile</Typography>
        <p className="pg-muted">Cards group related content on a bordered surface.</p>
      </Card>
    </Demo>
  );
}

function LayoutPrimitivesExample() {
  return (
    <Demo>
      <Stack gap={3}>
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
      </Stack>
    </Demo>
  );
}

function PageChromeExample() {
  return (
    <Demo>
      <FilterToolbar title="Saved filters" collapsible activeCount={1} defaultOpen>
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
        <Button size="sm" variant="ghost">
          Discard
        </Button>
      </PageStickyActions>
    </Demo>
  );
}

function AuthShellExample() {
  const [step, setStep] = useState<'email' | 'password' | 'done'>('email');
  const [email, setEmail] = useState('ada@example.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const title = step === 'done' ? 'Welcome back' : step === 'password' ? 'Enter password' : 'Sign in';
  const description =
    step === 'done'
      ? `Signed in as ${email}.`
      : step === 'password'
        ? `Continue as ${email}.`
        : 'Use your workspace account.';

  return (
    <div className="pg-auth-frame">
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
                <TextBox
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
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
                <PasswordInput
                  id="auth-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </Field>
              <Button type="submit" loading={loading}>
                Sign in
              </Button>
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
      </AuthShell>
    </div>
  );
}

function ModalExample() {
  const [open, setOpen] = useState(false);
  const { showToast } = useToast();
  return (
    <Demo>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal
        open={open}
        title="Invite teammate"
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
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
      </Modal>
    </Demo>
  );
}

function MessageBoxExample() {
  const [open, setOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const { showToast } = useToast();
  return (
    <Demo>
      <div className="pg-row">
        <Button variant="danger" onClick={() => setOpen(true)}>
          Confirm delete
        </Button>
        <Button variant="secondary" onClick={() => setAlertOpen(true)}>
          Show alert
        </Button>
        <Button
          variant="secondary"
          onClick={async () => {
            const action = await showMessageBox({
              type: 'warning',
              title: 'Unsaved changes',
              message: 'Leave this page without saving?',
            });
            showToast({ message: `Action: ${action}` });
          }}
        >
          Imperative warning
        </Button>
      </div>
      <MessageBox
        open={open}
        type="confirm"
        title="Delete board?"
        message="Cards stay in the archive for 30 days."
        confirmLabel="Delete"
        danger
        onAction={(action) => {
          setOpen(false);
          if (action === 'yes') showToast({ message: 'Board deleted', tone: 'success' });
        }}
      />
      <MessageBox
        open={alertOpen}
        type="information"
        title="Export ready"
        message="The CSV is available in Downloads."
        onAction={() => setAlertOpen(false)}
      />
    </Demo>
  );
}

function ContextMenuExample() {
  const { showToast } = useToast();
  return (
    <Demo>
      <ContextMenu
        items={[
          { id: 'copy', label: 'Copy', onClick: () => showToast({ message: 'Copied' }) },
          {
            id: 'share',
            label: 'Share',
            children: [{ id: 'link', label: 'Copy link', onClick: () => showToast({ message: 'Link copied' }) }],
          },
        ]}
      >
        <div className="pg-demo" style={{ minHeight: '8rem' }}>
          Right click this area
        </div>
      </ContextMenu>
    </Demo>
  );
}

function PromptModalExample() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Release checklist');
  return (
    <Demo>
      <div className="pg-row">
        <Button onClick={() => setOpen(true)}>Rename view</Button>
        <span className="pg-muted">{name}</span>
      </div>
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
      />
    </Demo>
  );
}

function WhatsNewExample() {
  const [open, setOpen] = useState(false);
  return (
    <Demo>
      <Button onClick={() => setOpen(true)}>What&apos;s new</Button>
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
      />
    </Demo>
  );
}

function DrawerExample() {
  const [open, setOpen] = useState(false);
  return (
    <Demo>
      <Button onClick={() => setOpen(true)}>Open drawer</Button>
      <Drawer open={open} title="Filters" onClose={() => setOpen(false)}>
        <Stack gap={3}>
          <CheckboxGroup>
            <Checkbox label="Only my items" defaultChecked />
            <Checkbox label="Hide completed" />
          </CheckboxGroup>
          <Button onClick={() => setOpen(false)}>Apply</Button>
        </Stack>
      </Drawer>
    </Demo>
  );
}

function PopoverExample() {
  return (
    <Demo>
      <Popover anchor={<Button variant="secondary">Popover</Button>}>Filter options go here.</Popover>
    </Demo>
  );
}

function LightboxExample() {
  const [src, setSrc] = useState<string | null>(null);
  return (
    <Demo>
      <Button onClick={() => setSrc('https://picsum.photos/id/1015/1200/800')}>Open image</Button>
      <ImageLightbox src={src} alt="River" onClose={() => setSrc(null)} />
    </Demo>
  );
}

function PortalExample() {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  return (
    <Demo>
      <p className="pg-muted">The paragraph below is rendered with Portal into this box.</p>
      <div ref={setHost} className="pg-stack" />
      {host ? (
        <Portal container={host}>
          <Banner tone="success">Mounted by Portal in this container.</Banner>
        </Portal>
      ) : null}
    </Demo>
  );
}

function ClickAwayExample() {
  const [open, setOpen] = useState(false);
  return (
    <Demo>
      <ClickAwayListener onClickAway={() => setOpen(false)}>
        <div className="pg-stack">
          <Button variant="secondary" onClick={() => setOpen(true)}>
            Open panel
          </Button>
          {open ? <Card>Click outside this panel to close it.</Card> : null}
        </div>
      </ClickAwayListener>
    </Demo>
  );
}

function BackdropExample() {
  const [open, setOpen] = useState(false);
  return (
    <Demo>
      <Button onClick={() => setOpen(true)}>Show backdrop</Button>
      <Backdrop open={open} onClick={() => setOpen(false)} />
    </Demo>
  );
}

function MediaQueryExample() {
  const compact = useMediaQuery('(max-width: 960px)');
  return (
    <Demo>
      <Banner>{compact ? 'Viewport is compact.' : 'Viewport is wide.'}</Banner>
    </Demo>
  );
}

function NoSsrExample() {
  return (
    <Demo>
      <NoSsr fallback={<Spinner />}>
        <Banner tone="success">Mounted in the browser.</Banner>
      </NoSsr>
    </Demo>
  );
}

function ScrollTopExample() {
  return (
    <Demo>
      <p className="pg-muted">ScrollToTopButton listens to window scroll and appears after the page moves past the threshold.</p>
      <ScrollToTopButton threshold={320} />
    </Demo>
  );
}

function MarkdownExample() {
  const [markdown, setMarkdown] = useState(SAMPLE_MD);
  return (
    <MarkdownEditor
      value={markdown}
      onChange={setMarkdown}
      onUpload={async (file) => ({ url: URL.createObjectURL(file), name: file.name })}
    />
  );
}

function MarkdownPreviewExample() {
  return (
    <Demo>
      <MarkdownPreview markdown={SAMPLE_MD} />
    </Demo>
  );
}

const MERMAID_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 80"><rect x="8" y="16" width="100" height="48" rx="8" fill="#0d9488"/><text x="28" y="46" fill="white">Tokens</text><path d="M108 40 H172" stroke="#94a3b8" stroke-width="2"/><rect x="172" y="16" width="100" height="48" rx="8" fill="#0369a1"/><text x="196" y="46" fill="white">Forms</text></svg>`;

function MermaidLightboxExample() {
  const [svg, setSvg] = useState<string | null>(null);
  return (
    <Demo>
      <Button onClick={() => setSvg(MERMAID_SVG)}>Open diagram</Button>
      <MermaidLightbox svgHtml={svg} onClose={() => setSvg(null)} />
    </Demo>
  );
}

function KanbanExample() {
  const { showToast } = useToast();
  const [items, setItems] = useState<KanbanItem[]>([
    { id: '1', columnId: 'backlog', title: 'Audit tokens', subtitle: 'Light and dark', badge: 'design', meta: { owner: 'Ada' } },
    { id: '2', columnId: 'ready', title: 'Form kit', subtitle: 'Labels, password, selects', color: '#0d9488' },
    { id: '3', columnId: 'doing', title: 'Markdown editor', subtitle: 'Toolbar and upload', badge: 'docs', color: '#0369a1' },
    { id: '4', columnId: 'doing', title: 'Gantt tree', subtitle: 'Parent and child rows' },
    { id: '5', columnId: 'review', title: 'Docs shell', subtitle: 'Menu by type', color: '#7c3aed' },
    { id: '6', columnId: 'done', title: 'Theme pickers', badge: 'done' },
  ]);
  return (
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
    />
  );
}

function GanttExample() {
  const [items, setItems] = useState<GanttItem[]>([
    { id: 'lib', label: 'TSUI 0.1', start: '2026-12-08', end: '2026-12-22', group: 'Release' },
    { id: 'theme', label: 'Themes', start: '2026-12-08', end: '2026-12-12', parentId: 'lib', color: '#0d9488' },
    { id: 'md', label: 'Markdown', start: '2026-12-11', end: '2026-12-18', parentId: 'lib', color: '#0369a1' },
    { id: 'boards', label: 'Boards', start: '2026-12-16', end: '2026-12-22', parentId: 'lib', color: '#059669' },
    { id: 'docs', label: 'Docs', start: '2026-12-19', end: '2026-12-21', group: 'Release', color: '#7c3aed' },
  ]);
  return <GanttChart items={items} editable onItemsChange={setItems} />;
}

function TimelineExample() {
  return (
    <Card>
      <Timeline
        items={[
          { id: 't1', title: 'Package scaffolded', at: '19 Dec 09:10', badge: 'setup', subtitle: 'pnpm, tsup, exports' },
          { id: 't2', title: 'Theme runtime landed', at: '19 Dec 14:40', color: '#0d9488' },
          { id: 't3', title: 'Markdown extracted', at: '19 Dec 18:05', subtitle: 'Preview, editor, Mermaid' },
          { id: 't4', title: 'Boards extracted', at: '19 Dec 21:20', badge: 'kanban' },
          { id: 't5', title: 'Docs playground', at: '19 Dec 23:33', subtitle: 'Menu by type' },
        ]}
      />
    </Card>
  );
}

function SchedulerExample() {
  return (
    <Scheduler
      events={[
        { id: '1', title: 'Design review', date: '2026-12-19' },
        { id: '2', title: 'Ship docs', date: '2026-12-22', color: '#0369a1' },
      ]}
    />
  );
}

function ChartsExample() {
  const chart = [
    { label: 'Mon', value: 8 },
    { label: 'Tue', value: 12 },
    { label: 'Wed', value: 7 },
    { label: 'Thu', value: 15 },
    { label: 'Fri', value: 11 },
  ];
  return (
    <Demo>
      <Stack gap={3}>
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
      <GaugeChart value={72} label="Coverage" />
      </Stack>
    </Demo>
  );
}

const EXAMPLES: Record<string, (props: { navigate: (id: string) => void }) => ReactNode> = {
  overview: OverviewExample,
  installation: InstallationExample,
  mcp: McpExample,
  theme: ThemeExample,
  inputs: (props) => <GroupIndex group="Inputs" {...props} />,
  button: ButtonExample,
  'icon-button': IconButtonExample,
  'button-group': ButtonGroupExample,
  fab: FabExample,
  'speed-dial': SpeedDialExample,
  'text-box': TextBoxExample,
  'text-area': TextAreaExample,
  password: PasswordExample,
  'number-field': NumberFieldExample,
  field: FieldExample,
  checkbox: CheckboxExample,
  radio: RadioExample,
  switch: SwitchExample,
  select: SelectExample,
  'multi-select': MultiSelectExample,
  slider: SliderExample,
  rating: RatingExample,
  'toggle-button': ToggleButtonExample,
  chip: ChipExample,
  'transfer-list': TransferListExample,
  'date-picker': DatePickerExample,
  'time-picker': TimePickerExample,
  'time-range': TimeRangeExample,
  'date-time-range': DateTimeRangeExample,
  'inline-fields': InlineFieldsExample,
  'data-display': (props) => <GroupIndex group="Data display" {...props} />,
  typography: TypographyExample,
  badge: BadgeExample,
  avatar: AvatarExample,
  list: ListExample,
  table: TableExample,
  'tree-view': TreeViewExample,
  accordion: AccordionExample,
  'image-list': ImageListExample,
  feedback: (props) => <GroupIndex group="Feedback" {...props} />,
  banner: BannerExample,
  toast: ToastExample,
  tooltip: TooltipExample,
  'message-box': MessageBoxExample,
  spinner: SpinnerExample,
  progress: ProgressExample,
  skeleton: SkeletonExample,
  'empty-state': EmptyStateExample,
  navigation: (props) => <GroupIndex group="Navigation" {...props} />,
  sidebar: SidebarExample,
  'app-bar': AppBarExample,
  breadcrumbs: BreadcrumbsExample,
  pagination: PaginationExample,
  stepper: StepperExample,
  tabs: TabsExample,
  'bottom-navigation': BottomNavigationExample,
  menubar: MenubarExample,
  dropdown: DropdownExample,
  'context-menu': ContextMenuExample,
  link: LinkExample,
  layout: (props) => <GroupIndex group="Layout" {...props} />,
  card: CardExample,
  'layout-primitives': LayoutPrimitivesExample,
  'page-chrome': PageChromeExample,
  'auth-shell': AuthShellExample,
  overlays: (props) => <GroupIndex group="Overlays" {...props} />,
  modal: ModalExample,
  'prompt-modal': PromptModalExample,
  'whats-new': WhatsNewExample,
  drawer: DrawerExample,
  popover: PopoverExample,
  lightbox: LightboxExample,
  utilities: (props) => <GroupIndex group="Utilities" {...props} />,
  portal: PortalExample,
  'click-away': ClickAwayExample,
  backdrop: BackdropExample,
  'media-query': MediaQueryExample,
  'no-ssr': NoSsrExample,
  'scroll-top': ScrollTopExample,
  markdown: MarkdownExample,
  'markdown-preview': MarkdownPreviewExample,
  'mermaid-lightbox': MermaidLightboxExample,
  boards: (props) => <GroupIndex group="Boards" {...props} />,
  kanban: KanbanExample,
  gantt: GanttExample,
  timeline: TimelineExample,
  scheduler: SchedulerExample,
  charts: ChartsExample,
  ...Object.fromEntries(Object.entries(EXTRA_EXAMPLES).map(([id, Example]) => [id, () => Example()])),
  icon: IconExample,
};

function IconExample({ navigate }: { navigate: (id: string) => void }) {
  return (
    <Demo>
      <div className="pg-row">
        <Icon name="search" size={20} />
        <Icon name="settings" size={20} />
        <Icon name="house" size={20} />
        <Icon name="pizza" size={20} />
        <Icon name="rocket" size={20} />
        <Icon name="triangle-exclamation-point" size={20} title="Warning" />
      </div>
      <div className="pg-row">
        <Button size="sm" variant="secondary" onClick={() => navigate('icons')}>
          Browse all icons
        </Button>
      </div>
    </Demo>
  );
}

export function DocExample({ id, navigate }: { id: string; navigate: (id: string) => void }) {
  const Example = EXAMPLES[id];
  if (!Example) return null;
  return <Example navigate={navigate} />;
}
