import { useMemo, useState } from 'react';
import {
  Avatar,
  Badge,
  Banner,
  Button,
  Chip,
  EmptyState,
  Field,
  StatusText,
  TextArea,
  useToast,
} from '@tiag0ss/tsui';
import { AppShell } from '../shared/AppShell';

type Folder = 'inbox' | 'mine' | 'waiting' | 'resolved';
type Status = 'Open' | 'Waiting' | 'Resolved';
type Priority = 'High' | 'Normal' | 'Low';

type Message = { id: string; from: string; body: string; at: string; agent?: boolean };
type Thread = {
  id: string;
  from: string;
  company: string;
  email: string;
  subject: string;
  preview: string;
  status: Status;
  priority: Priority;
  assignee: string;
  unread: boolean;
  sla: string;
  tags: string[];
  messages: Message[];
};

const THREADS: Thread[] = [
  {
    id: 't1', from: 'Ada Lovelace', company: 'Analytical Engines', email: 'ada@engines.example', subject: 'Invoice PDF is blank', preview: 'The download opens, but every page is empty.',
    status: 'Open', priority: 'High', assignee: 'Mira Chen', unread: true, sla: '42m left', tags: ['Billing', 'Bug'],
    messages: [{ id: 'm1', from: 'Ada Lovelace', body: 'The download opens, but every page is empty. Can you resend invoice 1042?', at: '09:14' }],
  },
  {
    id: 't2', from: 'Alan Turing', company: 'Bletchley Retail', email: 'alan@bletchley.example', subject: 'Need a second seat', preview: 'Can we add a viewer to the workspace this week?',
    status: 'Waiting', priority: 'Normal', assignee: 'Mira Chen', unread: false, sla: 'Waiting on customer', tags: ['Access'],
    messages: [
      { id: 'm2', from: 'Alan Turing', body: 'Can we add a viewer to the workspace this week?', at: 'Yesterday' },
      { id: 'm3', from: 'Support', body: 'Yes. Send the email address and we will invite them.', at: 'Yesterday', agent: true },
    ],
  },
  {
    id: 't3', from: 'Grace Hopper', company: 'Compiler Co', email: 'grace@compiler.example', subject: 'API token rotation', preview: 'The old token still works after rotation.',
    status: 'Open', priority: 'High', assignee: 'Unassigned', unread: true, sla: '1h 10m left', tags: ['Security', 'API'],
    messages: [{ id: 'm4', from: 'Grace Hopper', body: 'The old token still works after rotation. Is that expected?', at: '08:02' }],
  },
  {
    id: 't4', from: 'Katherine Johnson', company: 'Orbital Labs', email: 'katherine@orbital.example', subject: 'Damaged retail shipment', preview: 'The stand arrived with a dented corner.',
    status: 'Open', priority: 'Normal', assignee: 'Jonas Reed', unread: false, sla: '3h left', tags: ['Fulfilment'],
    messages: [{ id: 'm5', from: 'Katherine Johnson', body: 'The stand arrived with a dented corner. Photos attached to the order.', at: 'Yesterday' }],
  },
  {
    id: 't5', from: 'Margaret Hamilton', company: 'Apollo Systems', email: 'margaret@apollo.example', subject: 'Thanks for the restore', preview: 'The missing project is back.',
    status: 'Resolved', priority: 'Low', assignee: 'Mira Chen', unread: false, sla: 'Closed', tags: ['Success'],
    messages: [
      { id: 'm6', from: 'Margaret Hamilton', body: 'The missing project is back. Thank you.', at: 'Monday' },
      { id: 'm7', from: 'Support', body: 'Glad it is restored. Closing this thread.', at: 'Monday', agent: true },
    ],
  },
];

function statusTone(status: Status) {
  if (status === 'Resolved') return 'success' as const;
  if (status === 'Waiting') return 'warning' as const;
  return 'info' as const;
}

export function InboxApp() {
  const { showToast } = useToast();
  const [folder, setFolder] = useState<Folder>('inbox');
  const [threads, setThreads] = useState(() => THREADS.map((thread, index) => (index === 0 ? { ...thread, unread: false } : thread)));
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(THREADS[0]!.id);
  const [reply, setReply] = useState('');

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return threads.filter((thread) => {
      const matchesQuery = !needle || `${thread.from} ${thread.company} ${thread.subject} ${thread.preview}`.toLowerCase().includes(needle);
      const matchesFolder =
        folder === 'inbox' ? thread.status !== 'Resolved' :
        folder === 'mine' ? thread.assignee === 'Mira Chen' && thread.status !== 'Resolved' :
        folder === 'waiting' ? thread.status === 'Waiting' :
        thread.status === 'Resolved';
      return matchesQuery && matchesFolder;
    });
  }, [threads, query, folder]);

  const selected = threads.find((thread) => thread.id === selectedId) ?? visible[0] ?? null;
  const unreadCount = threads.filter((thread) => thread.unread).length;

  const openThread = (id: string) => {
    setSelectedId(id);
    setThreads((current) => current.map((thread) => (thread.id === id ? { ...thread, unread: false } : thread)));
  };

  const sendReply = () => {
    if (!selected || !reply.trim()) return;
    const body = reply.trim();
    setThreads((current) =>
      current.map((thread) =>
        thread.id === selected.id
          ? {
              ...thread,
              status: 'Waiting',
              preview: body,
              messages: [...thread.messages, { id: `${thread.id}-${thread.messages.length + 1}`, from: 'Support', body, at: 'Now', agent: true }],
            }
          : thread,
      ),
    );
    setReply('');
    showToast({ message: 'Reply sent', tone: 'success' });
  };

  return (
    <AppShell
      product="Northwind"
      kicker="Support"
      nav={[
        { id: 'inbox', label: 'Inbox', icon: 'inbox', badge: unreadCount || undefined },
        { id: 'mine', label: 'Assigned to me', icon: 'users' },
        { id: 'waiting', label: 'Waiting', icon: 'receipt' },
        { id: 'resolved', label: 'Resolved', icon: 'package' },
      ]}
      active={folder}
      onNavigate={(id) => setFolder(id as Folder)}
      title="Support inbox"
      subtitle="Customer conversations, SLA, and ownership."
      query={query}
      onQuery={setQuery}
      searchPlaceholder="Search people, companies, or subjects"
      notifications={[
        { id: 'i1', title: 'SLA warning on invoice PDF', text: 'Ada Lovelace is inside the last hour.', time: '12m', read: false },
        { id: 'i2', title: 'New security thread', text: 'Grace Hopper reported token rotation.', time: '1h', read: false },
      ]}
      userName="Mira Chen"
      userRole="Support lead"
    >
      <div className="tpl-inbox">
        <section className="tpl-panel">
          <div className="tpl-spread">
            <strong>{visible.length} conversations</strong>
            <Badge>{unreadCount} unread</Badge>
          </div>
          {visible.length === 0 ? (
            <EmptyState title="No threads" message="Nothing matches this folder." />
          ) : (
            visible.map((thread) => (
              <button
                key={thread.id}
                type="button"
                className={`tpl-nav-item${selected?.id === thread.id ? ' is-active' : ''}`}
                onClick={() => openThread(thread.id)}
                style={{ gridTemplateColumns: 'auto minmax(0, 1fr)' }}
              >
                <Avatar name={thread.from} size="sm" />
                <span className="tpl-inbox-item">
                  <span className="tpl-spread">
                    <strong>{thread.from}</strong>
                    {thread.unread ? <Badge>New</Badge> : null}
                  </span>
                  <span>{thread.subject}</span>
                  <span className="tpl-muted">{thread.preview}</span>
                </span>
              </button>
            ))
          )}
        </section>
        <section className="tpl-panel">
          {selected ? (
            <>
              <div className="tpl-spread">
                <div>
                  <strong>{selected.subject}</strong>
                  <div className="tpl-muted">{selected.from} · {selected.company}</div>
                </div>
                <StatusText state={statusTone(selected.status)}>{selected.status}</StatusText>
              </div>
              <div className="tpl-chip-row">
                {selected.tags.map((tag) => <Chip key={tag} label={tag} />)}
                <Chip label={selected.priority} selected={selected.priority === 'High'} />
              </div>
              <div className="tpl-thread">
                {selected.messages.map((message) => (
                  <div key={message.id} className={`tpl-msg${message.agent ? ' is-agent' : ''}`}>
                    <div className="tpl-spread">
                      <strong>{message.from}</strong>
                      <span className="tpl-muted">{message.at}</span>
                    </div>
                    <p>{message.body}</p>
                  </div>
                ))}
              </div>
              {selected.status === 'Resolved' ? (
                <Banner>This thread is resolved. Reopen it to keep the conversation going.</Banner>
              ) : (
                <Field label="Reply" htmlFor="inbox-reply">
                  <TextArea id="inbox-reply" value={reply} onChange={(event) => setReply(event.target.value)} rows={4} />
                </Field>
              )}
              <div className="tpl-row">
                {selected.status === 'Resolved' ? (
                  <Button variant="secondary" onClick={() => setThreads((current) => current.map((thread) => (thread.id === selected.id ? { ...thread, status: 'Open' } : thread)))}>
                    Reopen
                  </Button>
                ) : (
                  <>
                    <Button disabled={!reply.trim()} onClick={sendReply}>Send reply</Button>
                    <Button
                      variant="secondary"
                      onClick={() => {
                        setThreads((current) => current.map((thread) => (thread.id === selected.id ? { ...thread, status: 'Resolved', unread: false } : thread)));
                        showToast({ message: 'Thread resolved', tone: 'success' });
                      }}
                    >
                      Resolve
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setReply('Thanks for the report. We reproduced the issue and will follow up with a fixed file today.');
                      }}
                    >
                      Insert canned reply
                    </Button>
                  </>
                )}
              </div>
            </>
          ) : (
            <EmptyState title="Select a thread" message="Choose a conversation from the list." />
          )}
        </section>
        <aside className="tpl-panel">
          {selected ? (
            <>
              <div className="tpl-person">
                <Avatar name={selected.from} />
                <div>
                  <strong>{selected.from}</strong>
                  <div className="tpl-muted">{selected.company}</div>
                </div>
              </div>
              <div className="tpl-total"><span>Email</span><span>{selected.email}</span></div>
              <div className="tpl-total"><span>Assignee</span><span>{selected.assignee}</span></div>
              <div className="tpl-total"><span>SLA</span><span>{selected.sla}</span></div>
              <div className="tpl-total"><span>Priority</span><span>{selected.priority}</span></div>
              <Button
                variant="secondary"
                onClick={() => {
                  setThreads((current) => current.map((thread) => (thread.id === selected.id ? { ...thread, assignee: 'Mira Chen' } : thread)));
                  showToast({ message: 'Assigned to you', tone: 'success' });
                }}
              >
                Assign to me
              </Button>
            </>
          ) : (
            <p className="tpl-muted">Customer details appear here.</p>
          )}
        </aside>
      </div>
    </AppShell>
  );
}
