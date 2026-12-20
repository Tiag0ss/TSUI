import { useState, type ReactNode } from 'react';
import {
  ActionSheet,
  AnimateOnScroll,
  AnalyticalCardHeader,
  AreaChart,
  Avatar,
  AvatarBadge,
  AvatarGroup,
  Bar,
  BarChart,
  BarcodeScannerDialog,
  Box,
  Button,
  Calendar,
  CalendarLegend,
  Card,
  CardHeader,
  Carousel,
  Checkbox,
  CollapsibleFilterPanel,
  ColorPalette,
  ColorPalettePopover,
  ColorPicker,
  Container,
  CountBadge,
  Compare,
  DataView,
  DateField,
  DateRangePicker,
  DateTimePicker,
  DigitalClock,
  Divider,
  DynamicDateRange,
  DynamicPage,
  DynamicSideContent,
  ExpandableText,
  FileUploader,
  Chip,
  FilterBar,
  FilterBarField,
  FlexibleColumnLayout,
  FloatLabel,
  FocusTrap,
  Form,
  FormGroup,
  FormItem,
  GaugeChart,
  Grid,
  GridItem,
  HeatmapChart,
  HeroBanner,
  Icon,
  ICON_GROUPS,
  ICON_NAMES,
  IftaLabel,
  Inplace,
  InputGroup,
  InputGroupAddon,
  InputMask,
  InputOtp,
  Knob,
  Label,
  Listbox,
  LineChart,
  Masonry,
  MediaGallery,
  MessageView,
  MessageViewButton,
  MeterGroup,
  Modal,
  MultiDatePicker,
  MultiInput,
  OrderList,
  OrganizationChart,
  NavigationLayout,
  NotificationList,
  NumericSideIndicator,
  ObjectPage,
  ObjectStatus,
  Page,
  PageLoadingSkeleton,
  PageStickyActions,
  PageStickyChrome,
  PageTabs,
  Panel,
  Paper,
  PieChart,
  RadarChart,
  ProductSwitch,
  RangeSlider,
  ScatterChart,
  ScrollArea,
  Search,
  SearchableSelect,
  SegmentedTagBadge,
  SelectDialog,
  Stack,
  Table,
  ShellBar,
  SplitButton,
  SplitterLayout,
  Terminal,
  TextBox,
  TimeField,
  TimePicker,
  Tokenizer,
  Toolbar,
  ToolbarSelect,
  ToolbarSeparator,
  ToolbarSpacer,
  UploadCollection,
  UserAvatar,
  UserMenu,
  UserSettingsDialog,
  VariantManagement,
  ViewSettingsDialog,
  Wizard,
  createOverlayManager,
  resolveDynamicDateRange,
  useKeyFilter,
  type DynamicDateRangeValue,
  type UploadedFile,
} from '@tiag0ss/tsui';

function Demo({ children }: { children: ReactNode }) {
  return <div className="pg-demo">{children}</div>;
}

const IMAGES = [
  { id: '1', src: 'https://picsum.photos/id/1015/640/360', alt: 'River', title: 'River' },
  { id: '2', src: 'https://picsum.photos/id/1016/640/360', alt: 'Canyon', title: 'Canyon' },
  { id: '3', src: 'https://picsum.photos/id/1025/640/360', alt: 'Pug', title: 'Pug' },
];

const CHART = [
  { label: 'Mon', value: 8 },
  { label: 'Tue', value: 12 },
  { label: 'Wed', value: 7 },
  { label: 'Thu', value: 15 },
  { label: 'Fri', value: 11 },
];

export const GAP_EXAMPLES: Record<string, () => ReactNode> = {
  'color-picker': function ColorPickerExample() {
    const [color, setColor] = useState('#0d9488');
    return (
      <Demo>
        <div style={{ display: 'grid', gap: '0.7rem', justifyItems: 'start' }}>
          <ColorPicker value={color} onChange={setColor} />
          <span className="pg-muted">Selected {color}</span>
        </div>
      </Demo>
    );
  },
  'color-palette': function ColorPaletteExample() {
    const [color, setColor] = useState('#2563eb');
    return (
      <Demo>
        <div style={{ display: 'grid', gap: '0.9rem', justifyItems: 'start' }}>
          <ColorPalette value={color} onChange={setColor} />
        </div>
      </Demo>
    );
  },
  'file-uploader': function FileUploaderExample() {
    const [names, setNames] = useState<string[]>([]);
    return (
      <Demo>
        <FileUploader multiple onFiles={(next) => setNames(next.map((file) => file.name))} />
        {names.length ? <p className="pg-muted">{names.join(', ')}</p> : null}
      </Demo>
    );
  },
  'multi-input': function MultiInputExample() {
    const [tokens, setTokens] = useState(['Ada']);
    return (
      <Demo>
        <MultiInput tokens={tokens} onTokensChange={setTokens} suggestions={['Ada', 'Alan', 'Grace', 'Linus']} />
      </Demo>
    );
  },
  search: function SearchExample() {
    const [query, setQuery] = useState('');
    const [scope, setScope] = useState('all');
    return (
      <Demo>
        <Search
          value={query}
          onChange={setQuery}
          scope={scope}
          onScopeChange={setScope}
          scopes={[
            { id: 'all', label: 'All' },
            { id: 'people', label: 'People' },
          ]}
          suggestions={[
            { id: '1', title: 'Ada Lovelace', description: 'Owner' },
            { id: '2', title: 'Alan Turing', description: 'Editor' },
            { id: '3', title: 'Grace Hopper', description: 'Reviewer' },
            { id: '4', title: 'Linus Torvalds', description: 'Viewer' },
            { id: '5', title: 'Margaret Hamilton', description: 'Owner' },
            { id: '6', title: 'Katherine Johnson', description: 'Editor' },
          ]}
        />
      </Demo>
    );
  },
  'range-slider': function RangeSliderExample() {
    const [range, setRange] = useState<[number, number]>([20, 70]);
    const [price, setPrice] = useState<[number, number]>([15, 45]);
    return (
      <Demo>
        <RangeSlider label="Score" value={range} onChange={setRange} min={0} max={100} />
        <RangeSlider label="Price" value={price} onChange={setPrice} min={10} max={80} step={5} />
      </Demo>
    );
  },
  'dynamic-date-range': function DynamicDateExample() {
    const [range, setRange] = useState<DynamicDateRangeValue>(() => resolveDynamicDateRange('thisWeek'));
    return (
      <Demo>
        <DynamicDateRange value={range} onChange={setRange} />
      </Demo>
    );
  },
  'form-layout': function FormExample() {
    return (
      <Demo>
        <Form columns={2}>
          <FormGroup title="Identity">
            <FormItem label="Name" required>
              <TextBox defaultValue="Ada" />
            </FormItem>
            <FormItem label="Role">
              <TextBox defaultValue="Owner" />
            </FormItem>
          </FormGroup>
        </Form>
      </Demo>
    );
  },
  icon: () => (
    <Demo>
      <div className="pg-row">
        <Icon name="search" size={20} />
        <Icon name="settings" size={20} />
        <Icon name="house" size={20} />
        <Icon name="pizza" size={20} />
        <Icon name="rocket" size={20} />
        <Icon name="triangle-exclamation-point" size={20} title="Warning" />
      </div>
    </Demo>
  ),
  icons: function IconsExample() {
    const [query, setQuery] = useState('');
    const [copied, setCopied] = useState('');
    const needle = query.trim().toLowerCase();
    const groups = ICON_GROUPS.map((group) => ({
      ...group,
      names: group.names.filter((name) => !needle || name.includes(needle) || group.title.toLowerCase().includes(needle)),
    })).filter((group) => group.names.length);
    return (
      <Demo>
        <div className="pg-icon-toolbar">
          <TextBox value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search icons" aria-label="Search icons" />
          <span className="pg-muted">{ICON_NAMES.length} icons</span>
          {copied ? <span className="pg-muted">Copied {copied}</span> : null}
        </div>
        {groups.length ? groups.map((group) => (
          <section key={group.id} className="pg-icon-group">
            <h4>{group.title}</h4>
            <div className="pg-icon-grid">
              {group.names.map((name) => (
                <button
                  key={name}
                  type="button"
                  className="pg-icon-tile"
                  title={`Copy ${name}`}
                  onClick={() => {
                    void navigator.clipboard?.writeText(name);
                    setCopied(name);
                  }}
                >
                  <Icon name={name} size={22} />
                  <span>{name}</span>
                </button>
              ))}
            </div>
          </section>
        )) : <p className="pg-muted">No icons match that search.</p>}
      </Demo>
    );
  },
  'avatar-group': () => (
    <Demo>
      <AvatarGroup items={[{ name: 'Ada' }, { name: 'Alan' }, { name: 'Grace' }, { name: 'Linus' }, { name: 'Margaret' }]} />
    </Demo>
  ),
  'calendar-legend': function CalendarLegendExample() {
    const [value, setValue] = useState('2026-12-19');
    return (
      <Demo>
        <Calendar value={value} onChange={setValue} />
        <CalendarLegend
          items={[
            { id: 'today', label: 'Today', color: '#0d9488' },
            { id: 'busy', label: 'Busy', color: '#d97706' },
          ]}
        />
      </Demo>
    );
  },
  carousel: () => (
    <Demo>
      <Carousel>
        <div style={{ padding: '2rem' }}>First slide</div>
        <div style={{ padding: '2rem' }}>Second slide</div>
        <div style={{ padding: '2rem' }}>Third slide</div>
      </Carousel>
    </Demo>
  ),
  'expandable-text': () => (
    <Demo>
      <ExpandableText>
        TSUI now includes the remaining UI5 React surfaces: color, upload, search, layouts, and dialogs. This paragraph is long enough to collapse until the reader asks for the rest of the copy.
      </ExpandableText>
    </Demo>
  ),
  'media-gallery': () => (
    <Demo>
      <MediaGallery items={IMAGES} />
    </Demo>
  ),
  'notification-list': () => (
    <Demo>
      <NotificationList
        items={[
          { id: '1', title: 'Build ready', text: 'Playground compiled.', time: '2m' },
          { id: '2', title: 'Theme saved', text: 'Synapse palette.', time: '1h', read: true },
        ]}
      />
    </Demo>
  ),
  'object-status': () => (
    <Demo>
      <div className="pg-row">
        <ObjectStatus state="success">Active</ObjectStatus>
        <ObjectStatus state="warning">Pending</ObjectStatus>
        <ObjectStatus state="error">Blocked</ObjectStatus>
        <ObjectStatus state="info">In review</ObjectStatus>
        <ObjectStatus>Draft</ObjectStatus>
      </div>
      <div className="pg-row" style={{ marginTop: '0.75rem' }}>
        <ObjectStatus state="success" inverted>
          Active
        </ObjectStatus>
        <ObjectStatus state="warning" inverted>
          Pending
        </ObjectStatus>
        <ObjectStatus state="error" inverted>
          Blocked
        </ObjectStatus>
      </div>
    </Demo>
  ),
  'analytical-card-header': () => (
    <Demo>
      <AnalyticalCardHeader title="Revenue" subtitle="This month" value="12.4" scale="k EUR" trend="up" state="success" />
    </Demo>
  ),
  'numeric-side-indicator': () => (
    <Demo>
      <NumericSideIndicator title="Open tasks" number={18} unit="items" state="warning" />
    </Demo>
  ),
  'hero-banner': () => (
    <Demo>
      <HeroBanner title="TSUI" subtitle="Reusable React components." actions={<Button>Open docs</Button>} />
    </Demo>
  ),
  'card-header': () => (
    <Demo>
      <Card>
        <CardHeader title="Ada Lovelace" subtitle="Owner" avatar={<Avatar name="Ada" size="sm" />} action={<Button size="sm">Edit</Button>} />
        Card body
      </Card>
    </Demo>
  ),
  'message-view': function MessageViewExample() {
    const [open, setOpen] = useState(true);
    const items = [
      { id: '1', title: 'Name is required', type: 'error' as const, group: 'Form', details: 'Enter a name before saving.' },
      { id: '2', title: 'Draft is unsaved', type: 'warning' as const, group: 'Form', subtitle: 'Save before leaving the page.' },
    ];
    return (
      <Demo>
        <MessageViewButton count={items.length} onClick={() => setOpen((value) => !value)} />
        {open ? <MessageView items={items} /> : <p className="pg-muted">Messages hidden.</p>}
      </Demo>
    );
  },
  'shell-bar': function ShellBarExample() {
    const [query, setQuery] = useState('');
    return (
      <Demo>
        <ShellBar
          title="TSUI"
          search={<Search value={query} onChange={setQuery} />}
          notificationCount={2}
          notifications={<NotificationList items={[{ id: '1', title: 'New comment', time: 'now' }]} />}
          productSwitch={<ProductSwitch items={[{ id: 'docs', title: 'Docs', subtitle: 'Library' }]} />}
          userMenu={<UserMenu name="Ada" subtitle="Owner" items={[{ id: 'out', label: 'Sign out' }]} />}
        />
      </Demo>
    );
  },
  wizard: function WizardExample() {
    const [step, setStep] = useState(0);
    return (
      <Demo>
        <Wizard
          activeStep={step}
          onStepChange={setStep}
          onFinish={() => setStep(0)}
          steps={[
            { id: 'one', title: 'Account', content: <TextBox placeholder="Email" /> },
            { id: 'two', title: 'Profile', content: <TextBox placeholder="Name" /> },
            { id: 'three', title: 'Review', content: <p>Ready to finish.</p> },
          ]}
        />
      </Demo>
    );
  },
  'navigation-layout': function NavigationLayoutExample() {
    const [section, setSection] = useState('Inbox');
    return (
      <Demo>
        <NavigationLayout
          navigation={
            <nav className="pg-nav-layout-menu" aria-label="Mailbox">
              {['Inbox', 'Archive', 'Sent'].map((item) => (
                <Button key={item} size="sm" variant={section === item ? 'secondary' : 'ghost'} onClick={() => setSection(item)}>
                  {item}
                </Button>
              ))}
            </nav>
          }
        >
          <strong>{section}</strong>
          <p className="pg-muted">This shell places a collapsible navigation slot beside page content. Use Sidebar for the app rail.</p>
        </NavigationLayout>
      </Demo>
    );
  },
  toolbar: function ToolbarExample() {
    const [filter, setFilter] = useState('all');
    const [status, setStatus] = useState('Ready');
    return (
      <Demo>
        <Toolbar
          overflow={
            <Button variant="toolbar" onClick={() => setStatus('Archived')}>
              Archive
            </Button>
          }
        >
          <Button variant="toolbar" onClick={() => setStatus('New item')}>
            New
          </Button>
          <ToolbarSeparator />
          <ToolbarSelect value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter">
            <option value="all">All</option>
            <option value="open">Open</option>
          </ToolbarSelect>
          <ToolbarSpacer />
          <Button variant="toolbar" onClick={() => setStatus('Saved')}>
            Save
          </Button>
        </Toolbar>
        <p className="pg-muted">{status}</p>
      </Demo>
    );
  },
  'split-button': function SplitButtonExample() {
    const [status, setStatus] = useState('No action yet');
    return (
      <Demo>
        <SplitButton
          label="Save"
          onClick={() => setStatus('Saved')}
          items={[
            { id: 'draft', label: 'Save draft', onClick: () => setStatus('Draft saved') },
            { id: 'copy', label: 'Save copy', onClick: () => setStatus('Copy saved') },
          ]}
        />
        <p className="pg-muted">{status}</p>
      </Demo>
    );
  },
  splitter: () => (
    <Demo>
      <SplitterLayout start={<p>Left pane</p>} end={<p>Right pane</p>} />
    </Demo>
  ),
  panel: () => (
    <Demo>
      <Panel header="Details">Panel body</Panel>
    </Demo>
  ),
  'page-layout': () => (
    <Demo>
      <Page header={<Bar start="Inbox" middle="12 items" end={<Button size="sm">New</Button>} />} footer={<Bar middle="Footer" />}>
        Page body
      </Page>
    </Demo>
  ),
  'dynamic-page': () => (
    <Demo>
      <p className="pg-muted">Unpin the header, then scroll the order list. Pin keeps the filters visible while scrolling.</p>
      <DynamicPage
        className="pg-dynamic-page"
        title="Orders"
        subtitle="This week"
        actions={<Button size="sm">New order</Button>}
        header={
          <FilterBar>
            <FilterBarField label="Customer">
              <TextBox placeholder="Customer" />
            </FilterBarField>
          </FilterBar>
        }
      >
        <div className="pg-stack">
          {Array.from({ length: 12 }, (_, index) => (
            <Paper key={index}>
              <strong>Order {1840 + index}</strong>
              <p className="pg-muted">Customer {index % 2 === 0 ? 'Northwind' : 'Contoso'} · {index % 3 === 0 ? 'Open' : 'Shipped'}</p>
            </Paper>
          ))}
        </div>
      </DynamicPage>
    </Demo>
  ),
  'dynamic-side-content': function DynamicSideContentExample() {
    const [sidePosition, setSidePosition] = useState<'start' | 'end'>('end');
    const [showSide, setShowSide] = useState(true);
    const [equalSplit, setEqualSplit] = useState(false);
    return (
      <Demo>
        <div className="pg-row" style={{ marginBottom: '0.75rem' }}>
          <Button size="sm" variant={sidePosition === 'start' ? 'secondary' : 'ghost'} onClick={() => setSidePosition('start')}>
            Side start
          </Button>
          <Button size="sm" variant={sidePosition === 'end' ? 'secondary' : 'ghost'} onClick={() => setSidePosition('end')}>
            Side end
          </Button>
          <Button size="sm" variant={showSide ? 'secondary' : 'ghost'} onClick={() => setShowSide((value) => !value)}>
            {showSide ? 'Hide side' : 'Show side'}
          </Button>
          <Button size="sm" variant={equalSplit ? 'secondary' : 'ghost'} onClick={() => setEqualSplit((value) => !value)}>
            Equal split
          </Button>
        </div>
        <DynamicSideContent
          sidePosition={sidePosition}
          showSide={showSide}
          equalSplit={equalSplit}
          sideWidth="18rem"
          main={
            <Paper>
              <strong>Invoice 2048</strong>
              <p className="pg-muted">Main content stays flexible. The side pane can move, hide, or share the width equally.</p>
            </Paper>
          }
          side={
            <>
              <strong>Details</strong>
              <p className="pg-muted">Due 12 Jan · EUR 1,240 · Status Open</p>
            </>
          }
        />
      </Demo>
    );
  },
  'flexible-column-layout': () => (
    <Demo>
      <FlexibleColumnLayout start={<p>List</p>} mid={<p>Detail</p>} />
    </Demo>
  ),
  'object-page': () => (
    <Demo>
      <ObjectPage
        title="Ada Lovelace"
        subtitle="Owner"
        sections={[
          { id: 'about', title: 'About', content: 'Profile details.' },
          { id: 'activity', title: 'Activity', content: 'Recent changes.' },
        ]}
      />
    </Demo>
  ),
  'filter-bar': function FilterBarExample() {
    const people = [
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
      applied.name ? { id: 'name', label: `Name: ${applied.name}` } : null,
      applied.role ? { id: 'role', label: `Role: ${applied.role}` } : null,
      applied.status ? { id: 'status', label: `Status: ${applied.status}` } : null,
    ].filter((chip): chip is { id: string; label: string } => Boolean(chip));

    const clear = () => {
      setName('');
      setRole('');
      setStatus('');
      setApplied({ name: '', role: '', status: '' });
    };

    return (
      <Demo>
        <div style={{ display: 'grid', gap: '0.8rem' }}>
          <FilterBar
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
          <p className="pg-muted">{rows.length === 1 ? '1 person' : `${rows.length} people`}</p>
          <Table
            columns={[
              { id: 'name', header: 'Name', accessor: (row) => row.name },
              { id: 'role', header: 'Role', accessor: (row) => row.role },
              { id: 'status', header: 'Status', accessor: (row) => row.status },
            ]}
            rows={rows}
            emptyMessage="No people match these filters."
          />
        </div>
      </Demo>
    );
  },
  'action-sheet': function ActionSheetExample() {
    const [open, setOpen] = useState(false);
    return (
      <Demo>
        <Button onClick={() => setOpen(true)}>Open actions</Button>
        <ActionSheet open={open} actions={[{ id: 'edit', label: 'Edit' }, { id: 'delete', label: 'Delete', danger: true }]} onClose={() => setOpen(false)} />
      </Demo>
    );
  },
  'select-dialog': function SelectDialogExample() {
    const [open, setOpen] = useState(false);
    const [ids, setIds] = useState<string[]>([]);
    return (
      <Demo>
        <Button onClick={() => setOpen(true)}>Select people</Button>
        <SelectDialog
          open={open}
          multiple
          items={[
            { id: 'ada', title: 'Ada Lovelace' },
            { id: 'alan', title: 'Alan Turing' },
          ]}
          selectedIds={ids}
          onConfirm={setIds}
          onClose={() => setOpen(false)}
        />
        <p>{ids.join(', ') || 'None selected'}</p>
      </Demo>
    );
  },
  'view-settings': function ViewSettingsExample() {
    const [open, setOpen] = useState(false);
    return (
      <Demo>
        <Button onClick={() => setOpen(true)}>View settings</Button>
        <ViewSettingsDialog
          open={open}
          sortFields={[{ id: 'name', label: 'Name' }, { id: 'role', label: 'Role' }]}
          filterFields={[{ id: 'role', label: 'Role', options: ['Owner', 'Editor'] }]}
          groupFields={[{ id: 'role', label: 'Role' }]}
          onConfirm={() => undefined}
          onClose={() => setOpen(false)}
        />
      </Demo>
    );
  },
  'variant-management': function VariantExample() {
    const [view, setView] = useState('default');
    return (
      <Demo>
        <VariantManagement
          value={view}
          onChange={setView}
          onSave={() => undefined}
          variants={[
            { id: 'default', label: 'Standard' },
            { id: 'compact', label: 'Compact' },
          ]}
        />
      </Demo>
    );
  },
  'user-settings': function UserSettingsExample() {
    const [open, setOpen] = useState(false);
    return (
      <Demo>
        <Button onClick={() => setOpen(true)}>Open settings</Button>
        <UserSettingsDialog open={open} onClose={() => setOpen(false)} />
      </Demo>
    );
  },
  'upload-collection': function UploadCollectionExample() {
    const [files, setFiles] = useState<UploadedFile[]>([
      { id: '1', name: 'notes.md', size: 2400, status: 'done' },
      { id: '2', name: 'diagram.png', size: 88000, status: 'uploading', progress: 45 },
    ]);
    const addFiles = (next: File[]) => {
      const added = next.map((file) => ({
        id: `${file.name}-${file.size}-${Date.now()}`,
        name: file.name,
        size: file.size,
        status: 'uploading' as const,
        progress: 8,
      }));
      setFiles((current) => [...current, ...added]);
      added.forEach((item) => {
        let progress = 8;
        const timer = window.setInterval(() => {
          progress = Math.min(100, progress + 18);
          setFiles((current) =>
            current.map((file) =>
              file.id === item.id ? { ...file, progress, status: progress >= 100 ? ('done' as const) : ('uploading' as const) } : file,
            ),
          );
          if (progress >= 100) window.clearInterval(timer);
        }, 220);
      });
    };
    return (
      <Demo>
        <p className="pg-muted">File uploader picks files. Upload collection is the queue: name, size, progress, and remove.</p>
        <FileUploader multiple onFiles={addFiles} />
        <UploadCollection items={files} onRemove={(id) => setFiles((current) => current.filter((item) => item.id !== id))} />
      </Demo>
    );
  },
  'barcode-scanner': function BarcodeExample() {
    const [open, setOpen] = useState(false);
    const [code, setCode] = useState('');
    return (
      <Demo>
        <Button onClick={() => setOpen(true)}>Scan</Button>
        <BarcodeScannerDialog open={open} onScan={setCode} onClose={() => setOpen(false)} />
        {code ? <p>{code}</p> : null}
      </Demo>
    );
  },
  label: () => (
    <Demo>
      <Label htmlFor="doc-label-email" required hint="Used for sign-in.">
        Email
      </Label>
      <TextBox id="doc-label-email" type="email" />
    </Demo>
  ),
  'date-field': function DateFieldExample() {
    const [date, setDate] = useState('2026-12-19');
    return (
      <Demo>
        <DateField value={date} onChange={setDate} />
        <p className="pg-muted">{date || 'Incomplete'}</p>
      </Demo>
    );
  },
  'time-field': function TimeFieldExample() {
    const [time, setTime] = useState('09:30');
    return (
      <Demo>
        <TimeField value={time} onChange={setTime} />
        <p className="pg-muted">{time || 'Incomplete'}</p>
      </Demo>
    );
  },
  calendar: function CalendarExample() {
    const [date, setDate] = useState('2026-12-19');
    return (
      <Demo>
        <Calendar value={date} onChange={setDate} />
      </Demo>
    );
  },
  'time-picker': function TimePickerExample() {
    const [time, setTime] = useState('09:30');
    return (
      <Demo>
        <TimePicker value={time} onChange={setTime} />
      </Demo>
    );
  },
  'date-time-picker': function DateTimePickerExample() {
    const [value, setValue] = useState({ date: '2026-12-19', time: '09:30' });
    return (
      <Demo>
        <DateTimePicker date={value.date} time={value.time} onChange={setValue} />
      </Demo>
    );
  },
  'date-range-picker': function DateRangePickerExample() {
    const [range, setRange] = useState({ start: '2026-12-18', end: '2026-12-22' });
    return (
      <Demo>
        <DateRangePicker start={range.start} end={range.end} onChange={setRange} />
        <p className="pg-muted">
          {range.start} → {range.end}
        </p>
      </Demo>
    );
  },
  tokenizer: function TokenizerExample() {
    const [tokens, setTokens] = useState(['Ada']);
    return (
      <Demo>
        <p className="pg-muted">Tokenizer is Multi input without suggestions. Type a value and press Enter.</p>
        <Tokenizer tokens={tokens} onTokensChange={setTokens} placeholder="Add a name" />
      </Demo>
    );
  },
  'digital-clock': function DigitalClockExample() {
    const [time, setTime] = useState('09:30');
    return (
      <Demo>
        <DigitalClock value={time} onChange={setTime} />
      </Demo>
    );
  },
  'color-palette-popover': function ColorPalettePopoverExample() {
    const [color, setColor] = useState('#2563eb');
    return (
      <Demo>
        <ColorPalettePopover value={color} onChange={setColor} />
      </Demo>
    );
  },
  'count-badge': () => (
    <Demo>
      <CountBadge count={4}>
        <Button variant="secondary">Inbox</Button>
      </CountBadge>
    </Demo>
  ),
  'segmented-tag-badge': () => (
    <Demo>
      <div className="pg-row">
        <SegmentedTagBadge name="product/ui" />
        <SegmentedTagBadge name="design/system/tokens" color="#0d9488" />
        <SegmentedTagBadge name="docs" />
      </div>
    </Demo>
  ),
  'user-avatar': () => (
    <Demo>
      <div className="pg-row">
        <UserAvatar userId="ada" name="Ada Lovelace" />
        <UserAvatar userId="grace" name="Grace Hopper" size="lg" />
      </div>
    </Demo>
  ),
  'avatar-badge': () => (
    <Demo>
      <div className="pg-row">
        <AvatarBadge status="online">
          <Avatar name="Ada Lovelace" />
        </AvatarBadge>
        <AvatarBadge count={3}>
          <Avatar name="Alan Turing" />
        </AvatarBadge>
      </div>
    </Demo>
  ),
  'page-loading-skeleton': () => (
    <Demo>
      <PageLoadingSkeleton />
    </Demo>
  ),
  'page-tabs': function PageTabsExample() {
    const [tab, setTab] = useState('overview');
    return (
      <Demo>
        <PageTabs
          activeId={tab}
          onChange={setTab}
          tabs={[
            { id: 'overview', label: 'Overview' },
            { id: 'activity', label: 'Activity' },
          ]}
        />
      </Demo>
    );
  },
  'product-switch': () => (
    <Demo>
      <ProductSwitch
        items={[
          { id: 'docs', title: 'Docs', subtitle: 'Library' },
          { id: 'boards', title: 'Boards', subtitle: 'Kanban' },
        ]}
      />
    </Demo>
  ),
  'user-menu': () => (
    <Demo>
      <UserMenu name="Ada" subtitle="Owner" items={[{ id: 'out', label: 'Sign out' }]} />
    </Demo>
  ),
  box: () => (
    <Demo>
      <Box>Content</Box>
    </Demo>
  ),
  stack: () => (
    <Demo>
      <Stack gap={4}>
        <Stack gap={3}>
          <Paper>
            <strong>Inbox</strong>
            <p className="pg-muted">12 unread messages</p>
          </Paper>
          <Paper>
            <strong>Archive</strong>
            <p className="pg-muted">Filed conversations</p>
          </Paper>
        </Stack>
        <Stack direction="row" gap={2} align="center" wrap>
          <Button>Save</Button>
          <Button variant="secondary">Save draft</Button>
          <Button variant="ghost">Cancel</Button>
        </Stack>
      </Stack>
    </Demo>
  ),
  container: function ContainerExample() {
    const [maxWidth, setMaxWidth] = useState<'sm' | 'md' | 'lg' | 'xl' | false>('md');
    return (
      <Demo>
        <div className="pg-row" style={{ marginBottom: '0.75rem' }}>
          {(['sm', 'md', 'lg', 'xl', false] as const).map((value) => (
            <Button key={String(value)} size="sm" variant={maxWidth === value ? 'secondary' : 'ghost'} onClick={() => setMaxWidth(value)}>
              {value === false ? 'Full' : value}
            </Button>
          ))}
        </div>
        <div className="pg-container-stage">
          <Container maxWidth={maxWidth}>
            <Paper>
              <strong>Centered column</strong>
              <p className="pg-muted">
                maxWidth {maxWidth === false ? 'false' : maxWidth}. The column stays in the middle of the page and stops growing past the selected width.
              </p>
            </Paper>
          </Container>
        </div>
      </Demo>
    );
  },
  grid: () => (
    <Demo>
      <Grid columns={3} gap={3}>
        <GridItem span={2}>
          <Paper>Grid span 2</Paper>
        </GridItem>
        <GridItem span={1}>
          <Paper elevation={2}>Paper</Paper>
        </GridItem>
      </Grid>
    </Demo>
  ),
  masonry: () => (
    <Demo>
      <Masonry columns={3}>
        <Card>Short</Card>
        <Card>Taller masonry block with extra copy so the columns stagger.</Card>
        <Card>Another card</Card>
      </Masonry>
    </Demo>
  ),
  paper: () => (
    <Demo>
      <Paper elevation={2}>Paper</Paper>
    </Demo>
  ),
  divider: () => (
    <Demo>
      <p>Above</p>
      <Divider />
      <p>Below</p>
    </Demo>
  ),
  bar: () => (
    <Demo>
      <Bar start="Inbox" middle="12 items" end={<Button size="sm">New</Button>} />
    </Demo>
  ),
  'collapsible-filter-panel': function CollapsibleFilterPanelExample() {
    const [assigned, setAssigned] = useState(true);
    return (
      <Demo>
        <CollapsibleFilterPanel title="Saved filters" activeCount={assigned ? 1 : 0} defaultOpen onClear={() => setAssigned(false)}>
          <Checkbox label="Assigned to me" checked={assigned} onChange={(event) => setAssigned(event.target.checked)} />
        </CollapsibleFilterPanel>
      </Demo>
    );
  },
  'page-sticky-chrome': () => (
    <Demo>
      <p className="pg-muted">Scroll inside the frame. The title strip stays at the top.</p>
      <div className="pg-scroll-frame">
        <PageStickyChrome>
          <div className="pg-row">
            <strong>Order 1842</strong>
            <span className="pg-muted">Open</span>
          </div>
        </PageStickyChrome>
        <div className="pg-scroll-body">
          {Array.from({ length: 10 }, (_, index) => (
            <p key={index}>Line {index + 1}. Page sticky chrome keeps the page header in view while the body scrolls.</p>
          ))}
        </div>
      </div>
    </Demo>
  ),
  'page-sticky-actions': () => (
    <Demo>
      <p className="pg-muted">Scroll inside the frame. Publish and Discard stay at the bottom.</p>
      <div className="pg-scroll-frame">
        <div className="pg-scroll-body">
          {Array.from({ length: 10 }, (_, index) => (
            <p key={index}>Line {index + 1}. Page sticky actions keep the commit row in view while the body scrolls.</p>
          ))}
        </div>
        <PageStickyActions>
          <Button size="sm">Publish</Button>
          <Button size="sm" variant="ghost">
            Discard
          </Button>
        </PageStickyActions>
      </div>
    </Demo>
  ),
  'bar-chart': () => (
    <Demo>
      <BarChart data={CHART} />
    </Demo>
  ),
  'line-chart': () => (
    <Demo>
      <LineChart
        categories={CHART.map((item) => item.label)}
        series={[
          { label: 'Open', values: CHART.map((item) => item.value) },
          { label: 'Closed', values: [3, 5, 4, 6, 8] },
        ]}
      />
    </Demo>
  ),
  'area-chart': () => (
    <Demo>
      <AreaChart data={CHART} />
    </Demo>
  ),
  'scatter-chart': () => (
    <Demo>
      <ScatterChart data={CHART.map((item, index) => ({ x: index + 1, y: item.value, label: item.label }))} />
    </Demo>
  ),
  'pie-chart': () => (
    <Demo>
      <PieChart data={CHART.slice(0, 3)} />
    </Demo>
  ),
  'radar-chart': () => (
    <Demo>
      <RadarChart
        categories={['Speed', 'Quality', 'Docs', 'Support', 'Themes']}
        series={[
          { label: 'TSUI', values: [8, 9, 7, 6, 9] },
          { label: 'Target', values: [7, 8, 8, 7, 8] },
        ]}
      />
    </Demo>
  ),
  'heatmap-chart': () => (
    <Demo>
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
    </Demo>
  ),
  'gauge-chart': () => (
    <Demo>
      <GaugeChart value={72} label="Coverage" />
    </Demo>
  ),
  'input-mask': function InputMaskExample() {
    const [value, setValue] = useState('');
    return (
      <Demo>
        <InputMask mask="99/99/9999" value={value} onChange={setValue} placeholder="__/__/____" />
      </Demo>
    );
  },
  'input-otp': function InputOtpExample() {
    const [code, setCode] = useState('');
    return (
      <Demo>
        <InputOtp value={code} onChange={setCode} />
      </Demo>
    );
  },
  knob: function KnobExample() {
    const [value, setValue] = useState(42);
    return (
      <Demo>
        <Knob value={value} onChange={setValue} />
      </Demo>
    );
  },
  'float-label': function FloatLabelExample() {
    const [user, setUser] = useState('');
    return (
      <Demo>
        <div style={{ display: 'grid', gap: '1rem', maxWidth: '16rem' }}>
          <FloatLabel label="Username" htmlFor="float-user">
            <TextBox id="float-user" placeholder=" " value={user} onChange={(event) => setUser(event.target.value)} />
          </FloatLabel>
          <IftaLabel label="Email" htmlFor="ifta-email">
            <TextBox id="ifta-email" defaultValue="ada@example.com" />
          </IftaLabel>
        </div>
      </Demo>
    );
  },
  'key-filter': function KeyFilterExample() {
    const digits = useKeyFilter('int');
    return (
      <Demo>
        <TextBox {...digits} placeholder="Digits only" />
      </Demo>
    );
  },
  'input-group': () => (
    <Demo>
      <InputGroup>
        <InputGroupAddon>https://</InputGroupAddon>
        <TextBox placeholder="website" />
        <InputGroupAddon>.com</InputGroupAddon>
      </InputGroup>
    </Demo>
  ),
  listbox: function ListboxExample() {
    const [city, setCity] = useState('lis');
    return (
      <Demo>
        <Listbox
          filter
          options={[
            { value: 'lis', label: 'Lisbon' },
            { value: 'opo', label: 'Porto' },
            { value: 'far', label: 'Faro' },
          ]}
          value={city}
          onChange={(value) => setCity(String(value))}
        />
      </Demo>
    );
  },
  'multi-date-picker': function MultiDateExample() {
    const [dates, setDates] = useState(['2026-12-20']);
    return (
      <Demo>
        <MultiDatePicker values={dates} onChange={setDates} />
      </Demo>
    );
  },
  'data-view': () => (
    <Demo>
      <DataView
        items={[
          { id: '1', name: 'Docs', role: 'Library' },
          { id: '2', name: 'Boards', role: 'Kanban' },
          { id: '3', name: 'Gantt', role: 'Plan' },
          { id: '4', name: 'Theme', role: 'Tokens' },
        ]}
        pageSize={3}
        renderItem={(item, layout) => (
          <Card>
            <strong>{item.name}</strong>
            <p className="pg-muted">{layout === 'grid' ? item.role : `${item.role} surface`}</p>
          </Card>
        )}
      />
    </Demo>
  ),
  'order-list': function OrderListExample() {
    const [items, setItems] = useState([
      { id: '1', label: 'Inbox' },
      { id: '2', label: 'Archive' },
      { id: '3', label: 'Drafts' },
    ]);
    return (
      <Demo>
        <OrderList items={items} onChange={setItems} />
      </Demo>
    );
  },
  'organization-chart': function OrgExample() {
    const [id, setId] = useState('ceo');
    return (
      <Demo>
        <OrganizationChart
          selectedId={id}
          onSelect={setId}
          nodes={[
            {
              id: 'ceo',
              label: 'Ada Lovelace',
              title: 'Chief Executive',
              children: [
                {
                  id: 'eng',
                  label: 'Alan Turing',
                  title: 'Engineering',
                  children: [
                    { id: 'fe', label: 'Grace Hopper', title: 'Frontend' },
                    { id: 'be', label: 'Ken Thompson', title: 'Backend' },
                    { id: 'qa', label: 'Margaret Hamilton', title: 'Quality' },
                  ],
                },
                {
                  id: 'des',
                  label: 'Susan Kare',
                  title: 'Design',
                  children: [{ id: 'ux', label: 'Don Norman', title: 'Research' }],
                },
                { id: 'ops', label: 'Radia Perlman', title: 'Operations' },
              ],
            },
          ]}
        />
      </Demo>
    );
  },
  'meter-group': () => (
    <Demo>
      <MeterGroup
        items={[
          { label: 'Apps', value: 24, color: '#0d9488' },
          { label: 'Media', value: 18, color: '#2563eb' },
          { label: 'System', value: 12, color: '#d97706' },
        ]}
      />
    </Demo>
  ),
  inplace: function InplaceExample() {
    const [name, setName] = useState('Ada Lovelace');
    return (
      <Demo>
        <Inplace display={name}>
          <TextBox value={name} onChange={(event) => setName(event.target.value)} />
        </Inplace>
      </Demo>
    );
  },
  terminal: () => (
    <Demo>
      <Terminal onCommand={(command) => (command === 'help' ? 'Commands: help, ping' : command === 'ping' ? 'pong' : `Unknown: ${command}`)} />
    </Demo>
  ),
  'scroll-area': () => (
    <Demo>
      <ScrollArea height={140}>
        {Array.from({ length: 12 }, (_, index) => (
          <p key={index}>Scrollable row {index + 1}</p>
        ))}
      </ScrollArea>
    </Demo>
  ),
  'animate-on-scroll': () => (
    <Demo>
      <ScrollArea height={220}>
        <p className="pg-muted">Scroll to reveal the cards.</p>
        <div style={{ height: 180 }} />
        <AnimateOnScroll>
          <Card>This card rises into view.</Card>
        </AnimateOnScroll>
        <div style={{ height: 80 }} />
        <AnimateOnScroll animation="fade">
          <Card>This card fades in and stays visible.</Card>
        </AnimateOnScroll>
        <div style={{ height: 48 }} />
      </ScrollArea>
    </Demo>
  ),
  compare: () => (
    <Demo>
      <Compare
        before="https://picsum.photos/id/1015/800/360"
        after="https://picsum.photos/id/1015/800/360"
        beforeAlt="Colour photograph"
        afterAlt="Black and white photograph"
        afterStyle={{ filter: 'grayscale(1) contrast(1.08)' }}
      />
    </Demo>
  ),
  'focus-trap': () => (
    <Demo>
      <FocusTrap>
        <div style={{ display: 'grid', gap: '0.5rem', maxWidth: '16rem' }}>
          <TextBox placeholder="Name" />
          <Button>Save</Button>
        </div>
      </FocusTrap>
    </Demo>
  ),
  'overlay-manager': function OverlayManagerExample() {
    return (
      <Demo>
        <Button onClick={() => demoOverlay.open({ title: 'Saved' })}>Open overlay</Button>
        <demoOverlay.Viewport />
      </Demo>
    );
  },
};

const demoOverlay = createOverlayManager<{ title: string }>(({ title, onClose }) => (
  <Modal open title={title} onClose={onClose}>
    Overlay opened from anywhere.
  </Modal>
));
