import { useState, type ReactNode } from 'react';
import {
  Avatar,
  CountBadge,
  Icon,
  IconButton,
  NotificationList,
  Popover,
  Search,
  UserMenu,
  type IconName,
  type NotificationItem,
} from '@tiag0ss/tsui';

export type ShellNavItem = {
  id: string;
  label: string;
  icon: IconName;
  badge?: number;
};

export function AppShell({
  product,
  kicker,
  nav,
  active,
  onNavigate,
  title,
  subtitle,
  query,
  onQuery,
  searchPlaceholder = 'Search',
  notifications = [],
  actions,
  userName,
  userRole,
  children,
}: {
  product: string;
  kicker: string;
  nav: ShellNavItem[];
  active: string;
  onNavigate: (id: string) => void;
  title: string;
  subtitle?: string;
  query?: string;
  onQuery?: (value: string) => void;
  searchPlaceholder?: string;
  notifications?: NotificationItem[];
  actions?: ReactNode;
  userName: string;
  userRole: string;
  children: ReactNode;
}) {
  const [navOpen, setNavOpen] = useState(false);
  const unread = notifications.filter((item) => !item.read).length;

  return (
    <div className={`tpl-shell${navOpen ? ' is-nav-open' : ''}`}>
      <aside className="tpl-sidebar">
        <div className="tpl-brand">
          <span className="tpl-brand-mark">{product.slice(0, 1)}</span>
          <div>
            <strong>{product}</strong>
            <span>{kicker}</span>
          </div>
        </div>
        <nav className="tpl-nav">
          {nav.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`tpl-nav-item${active === item.id ? ' is-active' : ''}`}
              onClick={() => {
                onNavigate(item.id);
                setNavOpen(false);
              }}
            >
              <Icon name={item.icon} size={16} />
              <span>{item.label}</span>
              {item.badge ? <em>{item.badge}</em> : null}
            </button>
          ))}
        </nav>
        <div className="tpl-sidebar-foot">
          <Avatar name={userName} size="sm" />
          <div>
            <strong>{userName}</strong>
            <span>{userRole}</span>
          </div>
        </div>
      </aside>
      {navOpen ? <button type="button" className="tpl-nav-backdrop" aria-label="Close navigation" onClick={() => setNavOpen(false)} /> : null}
      <div className="tpl-workspace">
        <header className="tpl-header">
          <IconButton className="tpl-nav-toggle" label="Open navigation" icon={<Icon name="menu" />} onClick={() => setNavOpen(true)} />
          <div className="tpl-header-copy">
            <strong>{title}</strong>
            {subtitle ? <span>{subtitle}</span> : null}
          </div>
          {onQuery ? (
            <div className="tpl-header-search">
              <Search value={query ?? ''} onChange={onQuery} placeholder={searchPlaceholder} />
            </div>
          ) : (
            <span className="tpl-header-spacer" />
          )}
          <div className="tpl-header-actions">
            {actions}
            <Popover
              anchor={
                <CountBadge count={unread}>
                  <IconButton label="Notifications" icon={<Icon name="bell" />} />
                </CountBadge>
              }
            >
              <NotificationList items={notifications} />
            </Popover>
            <UserMenu
              name={userName}
              subtitle={userRole}
              items={[
                { id: 'profile', label: 'Profile' },
                { id: 'prefs', label: 'Preferences' },
                { id: 'signout', label: 'Sign out' },
              ]}
            />
          </div>
        </header>
        <main className="tpl-content">{children}</main>
      </div>
    </div>
  );
}
