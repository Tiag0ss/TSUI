import { useEffect, useMemo, useState } from 'react';
import {
  Avatar,
  Button,
  ColorVisionPicker,
  Drawer,
  DropdownMenu,
  Sidebar,
  TextBox,
  ThemeModePicker,
  ThemePalettePicker,
  ThemeProvider,
  ToastProvider,
  useTheme,
  useToast,
} from '@tiag0ss/tsui';
import { CATALOG, CATALOG_BY_ID, catalogGroups } from './catalog';
import { DocPage } from './DocPage';
import { icons } from './icons';
import { openTemplate, TEMPLATES } from './templates';
import './playground.css';

const GROUP_ICONS: Record<string, typeof icons.overview> = {
  'Getting started': icons.overview,
  Templates: icons.overview,
  Theme: icons.feedback,
  Icons: icons.icons,
  Inputs: icons.forms,
  'Data display': icons.overview,
  Feedback: icons.feedback,
  Navigation: icons.overlays,
  Layout: icons.overview,
  Overlays: icons.overlays,
  Utilities: icons.forms,
  Content: icons.markdown,
  Boards: icons.kanban,
};

const PAGE_ALIASES: Record<string, string> = {
  tokenizer: 'multi-input',
  'page-tabs': 'tabs',
  'user-avatar': 'avatar',
  'collapsible-filter-panel': 'filter-toolbar',
  'confirm-modal': 'message-box',
  'time-field': 'time-picker',
  'time-clock': 'time-picker',
  'digital-clock': 'time-picker',
  calendar: 'date-picker',
  'date-field': 'date-picker',
  'data-grid': 'table',
  autocomplete: 'select',
  listbox: 'select',
  demos: 'templates',
  'demo-shop': 'templates',
  'demo-dashboard': 'templates',
  'demo-inbox': 'templates',
  'demo-workspace': 'templates',
  'demo-sign-in': 'templates',
  'demo-settings': 'templates',
  'demo-directory': 'templates',
};

function readPageId() {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  const id = PAGE_ALIASES[raw] ?? raw;
  return id && CATALOG_BY_ID[id] ? id : 'overview';
}

function PlaygroundInner() {
  const theme = useTheme();
  const { showToast } = useToast();
  const [page, setPage] = useState(readPageId);
  const [query, setQuery] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);

  const navigate = (id: string) => {
    const resolved = PAGE_ALIASES[id] ?? id;
    const next = CATALOG_BY_ID[resolved] ? resolved : 'overview';
    window.location.hash = `#/${next}`;
    setPage(next);
  };

  useEffect(() => {
    const onHash = () => {
      const raw = window.location.hash.replace(/^#\/?/, '').trim();
      const id = readPageId();
      if (!window.location.hash) window.location.hash = '#/overview';
      else if (raw !== id) window.location.hash = `#/${id}`;
      setPage(id);
    };
    onHash();
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.querySelector('.pg-content')?.scrollTo({ top: 0 });
  }, [page]);

  const current = CATALOG_BY_ID[page] ?? CATALOG_BY_ID.overview;
  const needle = query.trim().toLowerCase();

  const menu = useMemo(() => {
    return catalogGroups()
      .map((section) => {
        if (section.group === 'Templates') {
          const templates = TEMPLATES.filter((item) => {
            if (!needle) return true;
            return `${item.title} ${item.summary}`.toLowerCase().includes(needle);
          });
          const indexMatches = !needle || 'templates standalone apps'.includes(needle) || section.items.some((item) => `${item.title} ${item.summary}`.toLowerCase().includes(needle));
          if (templates.length === 0 && !indexMatches) return null;
          return [
            {
              id: 'group-Templates',
              label: 'Templates',
              section: 'Templates',
              icon: GROUP_ICONS.Templates,
              active: page === 'templates',
              onClick: () => navigate('templates'),
              children: (templates.length ? templates : TEMPLATES).map((item) => ({
                id: item.id,
                label: item.title,
                onClick: () => openTemplate(item.href),
              })),
            },
          ];
        }
        const items = section.items.filter((item) => {
          if (!needle) return true;
          return `${item.title} ${item.summary} ${item.group} ${item.id} ${(item.importNames ?? []).join(' ')} ${(item.keywords ?? []).join(' ')}`.toLowerCase().includes(needle);
        });
        if (items.length === 0) return null;
        const indexItem = items.find((item) => item.index);
        const children = items.filter((item) => !item.index);
        if (section.group === 'Getting started' || section.group === 'Theme' || section.group === 'Icons' || section.group === 'Content') {
          return items.map((item) => ({
            id: item.id,
            label: item.title,
            section: section.group,
            icon: GROUP_ICONS[section.group],
            active: page === item.id,
            onClick: () => navigate(item.id),
          }));
        }
        return [
          {
            id: `group-${section.group}`,
            label: section.group,
            section: section.group === 'Boards' ? 'Boards' : 'Components',
            icon: GROUP_ICONS[section.group],
            active: current.group === section.group,
            onClick: () => navigate(indexItem?.id ?? children[0]?.id ?? 'overview'),
            children: children.map((item) => ({
              id: item.id,
              label: item.title,
              active: page === item.id,
              onClick: () => navigate(item.id),
            })),
          },
        ];
      })
      .flat()
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [current.group, needle, page]);

  return (
    <div className="pg-shell tsui-root">
      <Sidebar
        brand="TSUI"
        persistKey="tsui.sidebar.pinned"
        defaultGroupsOpen={Boolean(needle)}
        items={menu}
        header={
          <div className="pg-brand">
            <strong>TSUI</strong>
            <span>Docs</span>
          </div>
        }
        toolbar={
          <TextBox
            type="search"
            placeholder="Search components"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search components"
          />
        }
        footer={
          <div className="pg-row">
            <Avatar userId="tiago" name="Tiago" size="sm" />
            <span className="pg-muted">Playground user</span>
          </div>
        }
      />
      <div className="pg-main">
        <header className="pg-topbar">
          <h1>{current.title}</h1>
          <span className="pg-muted">{current.group}</span>
          <div className="pg-grow" />
          <Button size="sm" variant="ghost" onClick={() => setSettingsOpen(true)}>
            Appearance
          </Button>
          <DropdownMenu
            label="Actions"
            items={[
              { id: 'toast', label: 'Show toast', onClick: () => showToast({ message: 'Docs are ready', tone: 'success' }) },
              { id: 'overview', label: 'Go to overview', onClick: () => navigate('overview') },
            ]}
          />
          <Avatar userId="tiago" name="Tiago Silva" />
        </header>
        <main className="pg-content">
          <DocPage id={page} navigate={navigate} />
        </main>
      </div>

      <Drawer open={settingsOpen} title="Appearance" onClose={() => setSettingsOpen(false)}>
        <div className="pg-stack">
          <ThemeModePicker mode={theme.mode} onChange={theme.setMode} />
          <ThemePalettePicker palette={theme.palette} onChange={theme.setPalette} />
          <ColorVisionPicker mode={theme.colorVision} onChange={theme.setColorVision} />
        </div>
      </Drawer>
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <PlaygroundInner />
      </ToastProvider>
    </ThemeProvider>
  );
}
