import { useMemo, useState } from 'react';
import {
  Avatar,
  Badge,
  Button,
  Checkbox,
  Drawer,
  Field,
  LinearProgress,
  Modal,
  SearchableSelect,
  StatusText,
  Table,
  TextBox,
  useToast,
  type TableColumn,
} from '@tiag0ss/tsui';
import { KanbanBoard, type KanbanItem } from '@tiag0ss/tsui/kanban';
import { AppShell } from '../shared/AppShell';

type PageId = 'overview' | 'board' | 'backlog' | 'team';

type Task = KanbanItem & {
  priority: 'High' | 'Medium' | 'Low';
  due: string;
  estimate: string;
};

const COLUMNS = [
  { id: 'todo', label: 'To do', color: '#64748b' },
  { id: 'doing', label: 'In progress', color: '#0ea5e9' },
  { id: 'review', label: 'Review', color: '#f59e0b' },
  { id: 'done', label: 'Done', color: '#22c55e' },
];

const INITIAL_TASKS: Task[] = [
  { id: 'w1', columnId: 'todo', title: 'Catalog filters', subtitle: 'Shop', badge: 'Mira', meta: { owner: 'Mira Chen' }, priority: 'High', due: '28 Dec', estimate: '3d' },
  { id: 'w2', columnId: 'doing', title: 'Checkout wizard', subtitle: 'Shop', badge: 'Ada', meta: { owner: 'Ada Lovelace' }, priority: 'High', due: '27 Dec', estimate: '2d' },
  { id: 'w3', columnId: 'review', title: 'Refund report', subtitle: 'Dashboard', badge: 'Alan', meta: { owner: 'Alan Turing' }, priority: 'Medium', due: '29 Dec', estimate: '1d' },
  { id: 'w4', columnId: 'done', title: 'Inbox empty state', subtitle: 'Support', badge: 'Grace', meta: { owner: 'Grace Hopper' }, priority: 'Low', due: '20 Dec', estimate: '1d' },
  { id: 'w5', columnId: 'todo', title: 'Order drawer', subtitle: 'Dashboard', badge: 'Radia', meta: { owner: 'Radia Perlman' }, priority: 'Medium', due: '30 Dec', estimate: '2d' },
  { id: 'w6', columnId: 'doing', title: 'SLA badges', subtitle: 'Support', badge: 'Mira', meta: { owner: 'Mira Chen' }, priority: 'Medium', due: '28 Dec', estimate: '1d' },
  { id: 'w7', columnId: 'todo', title: 'Customer health cards', subtitle: 'Dashboard', badge: 'Ada', meta: { owner: 'Ada Lovelace' }, priority: 'Low', due: '2 Jan', estimate: '2d' },
  { id: 'w8', columnId: 'review', title: 'Bag summary', subtitle: 'Shop', badge: 'Grace', meta: { owner: 'Grace Hopper' }, priority: 'High', due: '27 Dec', estimate: '1d' },
];

const TEAM = [
  { id: 'p1', name: 'Mira Chen', role: 'Product', load: 72, tasks: 3 },
  { id: 'p2', name: 'Ada Lovelace', role: 'Engineering', load: 64, tasks: 2 },
  { id: 'p3', name: 'Alan Turing', role: 'Analytics', load: 41, tasks: 1 },
  { id: 'p4', name: 'Grace Hopper', role: 'Support', load: 55, tasks: 2 },
  { id: 'p5', name: 'Radia Perlman', role: 'Engineering', load: 38, tasks: 1 },
];

export function WorkspaceApp() {
  const { showToast } = useToast();
  const [page, setPage] = useState<PageId>('overview');
  const [query, setQuery] = useState('');
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [selected, setSelected] = useState<Task | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [owner, setOwner] = useState('Ada Lovelace');
  const [checks, setChecks] = useState<Record<string, boolean>>({ spec: true, design: false, qa: false });

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return tasks.filter((task) => !needle || `${task.title} ${task.subtitle} ${task.meta?.owner}`.toLowerCase().includes(needle));
  }, [tasks, query]);

  const done = tasks.filter((task) => task.columnId === 'done').length;
  const progress = Math.round((done / tasks.length) * 100);

  const columns: Array<TableColumn<Task>> = [
    { id: 'title', header: 'Task', accessor: (row) => row.title, sortValue: (row) => row.title },
    { id: 'area', header: 'Area', accessor: (row) => row.subtitle ?? '—', sortValue: (row) => String(row.subtitle ?? '') },
    { id: 'owner', header: 'Owner', accessor: (row) => String(row.meta?.owner ?? row.badge), sortValue: (row) => String(row.meta?.owner ?? '') },
    { id: 'priority', header: 'Priority', accessor: (row) => <Badge>{row.priority}</Badge>, sortValue: (row) => row.priority },
    { id: 'due', header: 'Due', accessor: (row) => row.due, sortValue: (row) => row.due },
    { id: 'status', header: 'Status', accessor: (row) => COLUMNS.find((column) => column.id === row.columnId)?.label ?? row.columnId },
  ];

  return (
    <AppShell
      product="Northwind"
      kicker="Product"
      nav={[
        { id: 'overview', label: 'Overview', icon: 'layout-dashboard' },
        { id: 'board', label: 'Board', icon: 'kanban' },
        { id: 'backlog', label: 'Backlog', icon: 'package', badge: tasks.filter((task) => task.columnId !== 'done').length },
        { id: 'team', label: 'Team', icon: 'users' },
      ]}
      active={page}
      onNavigate={(id) => setPage(id as PageId)}
      title={page === 'overview' ? 'Winter release' : page === 'board' ? 'Delivery board' : page === 'backlog' ? 'Backlog' : 'Team'}
      subtitle="Northwind storefront, operations, and support."
      query={query}
      onQuery={setQuery}
      searchPlaceholder="Search tasks or owners"
      notifications={[
        { id: 'w-n1', title: 'Checkout wizard is due today', text: 'Ada Lovelace moved the task to in progress.', time: '40m', read: false },
        { id: 'w-n2', title: 'Refund report is in review', text: 'Alan Turing requested a second look.', time: '2h', read: true },
      ]}
      actions={<Button onClick={() => setCreateOpen(true)}>New task</Button>}
      userName="Mira Chen"
      userRole="Product lead"
    >
      {page === 'overview' ? (
        <>
          <div className="tpl-kpis">
            <article className="tpl-kpi"><span className="tpl-muted">Sprint progress</span><strong>{progress}%</strong><small>{done} of {tasks.length} tasks done</small></article>
            <article className="tpl-kpi"><span className="tpl-muted">In progress</span><strong>{tasks.filter((task) => task.columnId === 'doing').length}</strong><small>Active this week</small></article>
            <article className="tpl-kpi"><span className="tpl-muted">In review</span><strong>{tasks.filter((task) => task.columnId === 'review').length}</strong><small>Waiting on sign-off</small></article>
            <article className="tpl-kpi"><span className="tpl-muted">At risk</span><strong>{tasks.filter((task) => task.priority === 'High' && task.columnId !== 'done').length}</strong><small>High priority still open</small></article>
          </div>
          <div className="tpl-panel">
            <strong>Release progress</strong>
            <LinearProgress value={progress} />
          </div>
          <div className="tpl-grid-2">
            <div className="tpl-panel">
              <strong>Due soon</strong>
              {tasks.filter((task) => task.columnId !== 'done').slice(0, 4).map((task) => (
                <button key={task.id} type="button" className="tpl-spread" onClick={() => setSelected(task)} style={{ width: '100%', border: 0, background: 'transparent', color: 'inherit', cursor: 'pointer', padding: '0.35rem 0' }}>
                  <span>{task.title}</span>
                  <span className="tpl-muted">{task.due}</span>
                </button>
              ))}
            </div>
            <div className="tpl-panel">
              <strong>Activity</strong>
              <div className="tpl-activity">
                <div className="tpl-activity-item"><strong>Ada Lovelace</strong><p>Moved Checkout wizard to In progress.</p></div>
                <div className="tpl-activity-item"><strong>Alan Turing</strong><p>Requested review on Refund report.</p></div>
                <div className="tpl-activity-item"><strong>Grace Hopper</strong><p>Closed Inbox empty state.</p></div>
              </div>
            </div>
          </div>
        </>
      ) : null}

      {page === 'board' ? (
        <KanbanBoard
          columns={COLUMNS}
          items={visible}
          filters={[
            { id: 'search', label: 'Search', type: 'search', placeholder: 'Search tasks' },
            {
              id: 'owner',
              label: 'Owner',
              type: 'select',
              field: 'owner',
              options: TEAM.map((person) => ({ value: person.name, label: person.name })),
            },
          ]}
          onItemMove={(payload) => setTasks(payload.items as Task[])}
          onItemClick={(item) => setSelected(item as Task)}
          renderCard={(item) => {
            const task = item as Task;
            return (
              <div className="tpl-stack">
                <strong>{task.title}</strong>
                <span className="tpl-muted">{task.subtitle} · {task.due}</span>
                <div className="tpl-spread">
                  <Badge>{task.priority}</Badge>
                  <span className="tpl-muted">{task.badge}</span>
                </div>
              </div>
            );
          }}
        />
      ) : null}

      {page === 'backlog' ? (
        <Table columns={columns} rows={visible} onRowClick={setSelected} emptyMessage="No tasks match this search." />
      ) : null}

      {page === 'team' ? (
        <div className="tpl-grid-2">
          {TEAM.map((person) => (
            <article key={person.id} className="tpl-card">
              <div className="tpl-person">
                <Avatar name={person.name} />
                <div>
                  <strong>{person.name}</strong>
                  <div className="tpl-muted">{person.role}</div>
                </div>
              </div>
              <div style={{ marginTop: '0.8rem' }}>
                <div className="tpl-spread"><span className="tpl-muted">Load</span><span>{person.load}%</span></div>
                <LinearProgress value={person.load} />
                <div className="tpl-muted" style={{ marginTop: '0.45rem' }}>{person.tasks} open tasks</div>
              </div>
            </article>
          ))}
        </div>
      ) : null}

      <Drawer open={Boolean(selected)} title={selected?.title ?? 'Task'} onClose={() => setSelected(null)}>
        {selected ? (
          <div className="tpl-stack">
            <p className="tpl-muted">{selected.subtitle} · {selected.estimate} · due {selected.due}</p>
            <div className="tpl-person">
              <Avatar name={String(selected.meta?.owner ?? selected.badge ?? 'Owner')} />
              <span>{String(selected.meta?.owner ?? selected.badge)}</span>
            </div>
            <StatusText state={selected.columnId === 'done' ? 'success' : 'info'}>
              {COLUMNS.find((column) => column.id === selected.columnId)?.label}
            </StatusText>
            <Badge>{selected.priority} priority</Badge>
            <Checkbox label="Spec agreed" checked={Boolean(checks.spec)} onChange={(event) => setChecks((current) => ({ ...current, spec: event.target.checked }))} />
            <Checkbox label="Design reviewed" checked={Boolean(checks.design)} onChange={(event) => setChecks((current) => ({ ...current, design: event.target.checked }))} />
            <Checkbox label="QA signed off" checked={Boolean(checks.qa)} onChange={(event) => setChecks((current) => ({ ...current, qa: event.target.checked }))} />
            <Button
              variant="secondary"
              onClick={() => {
                setTasks((current) => current.map((task) => (task.id === selected.id ? { ...task, columnId: 'done' } : task)));
                setSelected(null);
                showToast({ message: 'Task marked done', tone: 'success' });
              }}
            >
              Mark done
            </Button>
          </div>
        ) : null}
      </Drawer>

      <Modal
        open={createOpen}
        title="New task"
        onClose={() => setCreateOpen(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button
              disabled={!title.trim()}
              onClick={() => {
                const next: Task = {
                  id: `w${tasks.length + 1}`,
                  columnId: 'todo',
                  title: title.trim(),
                  subtitle: 'Workspace',
                  badge: owner.split(' ')[0],
                  meta: { owner },
                  priority: 'Medium',
                  due: '3 Jan',
                  estimate: '1d',
                };
                setTasks((current) => [...current, next]);
                setTitle('');
                setCreateOpen(false);
                setPage('board');
                showToast({ message: 'Task created', tone: 'success' });
              }}
            >
              Create
            </Button>
          </>
        }
      >
        <div className="tpl-stack">
          <Field label="Title" htmlFor="workspace-title">
            <TextBox id="workspace-title" value={title} onChange={(event) => setTitle(event.target.value)} />
          </Field>
          <Field label="Owner">
            <SearchableSelect
              value={owner}
              onChange={setOwner}
              options={TEAM.map((person) => ({ value: person.name, label: person.name }))}
            />
          </Field>
        </div>
      </Modal>
    </AppShell>
  );
}
