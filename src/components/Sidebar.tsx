import { useEffect, useMemo, useState, type ReactNode } from 'react';

export type SidebarItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  href?: string;
  active?: boolean;
  section?: string;
  children?: SidebarItem[];
  onClick?: () => void;
};

export type SidebarProps = {
  items: SidebarItem[];
  brand?: ReactNode;
  logo?: ReactNode;
  header?: ReactNode;
  toolbar?: ReactNode;
  footer?: ReactNode;
  pinned?: boolean;
  defaultPinned?: boolean;
  persistKey?: string | false;
  onPinnedChange?: (pinned: boolean) => void;
  pinLabel?: string;
  unpinLabel?: string;
  defaultGroupsOpen?: boolean;
};

function readPinned(persistKey: string | false, fallback: boolean): boolean {
  if (!persistKey || typeof window === 'undefined') return fallback;
  try {
    const stored = window.localStorage.getItem(persistKey);
    if (stored === '1') return true;
    if (stored === '0') return false;
  } catch {
    /* ignore quota / private mode */
  }
  return fallback;
}

function writePinned(persistKey: string | false, pinned: boolean): void {
  if (!persistKey || typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(persistKey, pinned ? '1' : '0');
  } catch {
    /* ignore quota / private mode */
  }
}

function PinIcon({ off }: { off?: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M12 17v5" />
      <path d="M9 10.76V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4.76a2 2 0 0 0 .59 1.42L17 14H7l1.41-1.82A2 2 0 0 0 9 10.76Z" />
      {off ? <path d="m4 4 16 16" /> : null}
    </svg>
  );
}

function groupItems(items: SidebarItem[]): Array<{ section: string | null; items: SidebarItem[] }> {
  const groups: Array<{ section: string | null; items: SidebarItem[] }> = [];
  for (const item of items) {
    const section = item.section?.trim() || null;
    const last = groups[groups.length - 1];
    if (last && last.section === section) last.items.push(item);
    else groups.push({ section, items: [item] });
  }
  return groups;
}

export function Sidebar({
  items,
  brand = 'TSUI',
  logo,
  header,
  toolbar,
  footer,
  pinned: pinnedProp,
  defaultPinned = false,
  persistKey = 'tsui.sidebar.pinned',
  onPinnedChange,
  pinLabel = 'Pin menu',
  unpinLabel = 'Unpin menu',
  defaultGroupsOpen = true,
}: SidebarProps) {
  const [internalPinned, setInternalPinned] = useState(() => readPinned(persistKey, defaultPinned));
  const [hydrated, setHydrated] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const pinned = pinnedProp ?? internalPinned;
  const expanded = pinned || hovered;
  const groups = useMemo(() => groupItems(items), [items]);

  useEffect(() => {
    if (pinnedProp !== undefined) return;
    setInternalPinned(readPinned(persistKey, defaultPinned));
    setHydrated(true);
  }, [defaultPinned, persistKey, pinnedProp]);

  useEffect(() => {
    if (!hydrated || pinnedProp !== undefined) return;
    writePinned(persistKey, internalPinned);
  }, [hydrated, internalPinned, persistKey, pinnedProp]);

  useEffect(() => {
    if (!defaultGroupsOpen) return;
    setOpenGroups((prev) => {
      const closed = Object.keys(prev).filter((id) => prev[id] === false);
      if (closed.length === 0) return prev;
      const next = { ...prev };
      for (const id of closed) delete next[id];
      return next;
    });
  }, [defaultGroupsOpen]);

  const setPinned = (next: boolean) => {
    if (pinnedProp === undefined) setInternalPinned(next);
    writePinned(persistKey, next);
    onPinnedChange?.(next);
  };

  const renderItem = (item: SidebarItem, nested = false) => {
    const hasChildren = !!item.children?.length;
    const childActive = item.children?.some((child) => child.active) ?? false;
    const groupOpen = openGroups[item.id] ?? (defaultGroupsOpen || Boolean(item.active) || childActive);
    const content = (
      <>
        <span className="tsui-sidebar-icon">{item.icon ?? '•'}</span>
        <span className="tsui-sidebar-label">{item.label}</span>
      </>
    );
    const className = `tsui-sidebar-item${item.active ? ' is-active' : ''}${nested ? ' is-nested' : ''}`;
    const control = item.href ? (
      <a href={item.href} className={className} title={item.label} onClick={item.onClick}>
        {content}
      </a>
    ) : (
      <button type="button" className={className} title={item.label} onClick={item.onClick}>
        {content}
      </button>
    );

    return (
      <div key={item.id} className="tsui-sidebar-block">
        <div className="tsui-sidebar-row">
          {control}
          {hasChildren && expanded ? (
            <button
              type="button"
              className="tsui-sidebar-group-toggle"
              aria-expanded={groupOpen}
              aria-label={groupOpen ? `Collapse ${item.label}` : `Expand ${item.label}`}
              onClick={() => setOpenGroups((prev) => ({ ...prev, [item.id]: !groupOpen }))}
            >
              {groupOpen ? '▾' : '▸'}
            </button>
          ) : null}
        </div>
        {hasChildren && expanded && groupOpen
          ? item.children!.map((child) => renderItem(child, true))
          : null}
      </div>
    );
  };

  return (
    <>
      <div className={`tsui-sidebar-spacer${pinned ? ' is-pinned' : ''}`} aria-hidden />
      <aside
        className={`tsui-sidebar${expanded ? ' is-expanded' : ' is-collapsed'}${pinned ? ' is-pinned' : ''}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="tsui-sidebar-header">
          <span className="tsui-sidebar-logo">{logo ?? '☰'}</span>
          <div className="tsui-sidebar-brand">{header ?? brand}</div>
          <button
            type="button"
            className="tsui-sidebar-pin"
            onClick={() => setPinned(!pinned)}
            title={pinned ? unpinLabel : pinLabel}
            aria-label={pinned ? unpinLabel : pinLabel}
            aria-pressed={pinned}
            tabIndex={expanded ? 0 : -1}
          >
            <PinIcon off={pinned} />
          </button>
        </div>
        {toolbar && expanded ? <div className="tsui-sidebar-toolbar">{toolbar}</div> : null}
        <nav className="tsui-sidebar-nav">
          {groups.map((group, index) => (
            <div key={`${group.section ?? 'root'}-${index}`} className="tsui-sidebar-group">
              {group.section ? (
                <div className="tsui-sidebar-section">
                  {expanded ? (
                    <>
                      <span>{group.section}</span>
                      <span className="tsui-sidebar-section-line" />
                    </>
                  ) : (
                    <span className="tsui-sidebar-section-line" aria-hidden />
                  )}
                </div>
              ) : null}
              {group.items.map((item) => renderItem(item))}
            </div>
          ))}
        </nav>
        {footer ? <div className="tsui-sidebar-footer">{expanded ? footer : null}</div> : null}
      </aside>
    </>
  );
}
