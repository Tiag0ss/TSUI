import { useState, type ReactNode } from 'react';
import { Avatar } from './Avatar';
import { CountBadge } from './CountBadge';
import { Icon } from './Icon';
import { IconButton } from './IconButton';
import { Popover } from './Popover';

export function AppHeader({
  title,
  logo,
  search,
  notifications,
  notificationCount = 0,
  appSwitcher,
  userMenu,
  actions,
}: {
  title: string;
  logo?: ReactNode;
  search?: ReactNode;
  notifications?: ReactNode;
  notificationCount?: number;
  appSwitcher?: ReactNode;
  userMenu?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="tsui-app-header">
      <div className="tsui-app-header-brand">
        {logo ?? <Icon name="grip" />}
        <strong>{title}</strong>
      </div>
      {search ? <div className="tsui-app-header-search">{search}</div> : <span className="tsui-app-header-spacer" />}
      <div className="tsui-app-header-actions">
        {actions}
        {notifications ? (
          <Popover
            anchor={
              <CountBadge count={notificationCount}>
                <IconButton label="Notifications" icon={<Icon name="bell" />} />
              </CountBadge>
            }
          >
            {notifications}
          </Popover>
        ) : null}
        {appSwitcher}
        {userMenu}
      </div>
    </header>
  );
}

export function AppSwitcher({
  items,
}: {
  items: Array<{ id: string; title: string; subtitle?: string; onClick?: () => void }>;
}) {
  return (
    <Popover anchor={<IconButton label="Products" icon={<Icon name="grid-3-x-3" />} />}>
      <div className="tsui-app-switcher">
        {items.map((item) => (
          <button key={item.id} type="button" onClick={item.onClick}>
            <strong>{item.title}</strong>
            {item.subtitle ? <span>{item.subtitle}</span> : null}
          </button>
        ))}
      </div>
    </Popover>
  );
}

export function UserMenu({
  name,
  subtitle,
  items,
}: {
  name: string;
  subtitle?: string;
  items: Array<{ id: string; label: string; onClick?: () => void }>;
}) {
  return (
    <Popover anchor={<Avatar name={name} size="sm" />}>
      <div className="tsui-user-menu">
        <div className="tsui-user-menu-head">
          <strong>{name}</strong>
          {subtitle ? <span>{subtitle}</span> : null}
        </div>
        {items.map((item) => (
          <button key={item.id} type="button" onClick={item.onClick}>
            {item.label}
          </button>
        ))}
      </div>
    </Popover>
  );
}

export function NavigationLayout({
  navigation,
  children,
  defaultOpen = true,
  open: openProp,
  onOpenChange,
}: {
  navigation: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const open = openProp ?? uncontrolledOpen;

  function setOpen(next: boolean) {
    if (openProp == null) setUncontrolledOpen(next);
    onOpenChange?.(next);
  }

  return (
    <div className={`tsui-nav-layout${open ? '' : ' is-collapsed'}`}>
      <aside>
        <IconButton
          label={open ? 'Collapse navigation' : 'Expand navigation'}
          icon={<Icon name="menu" />}
          onClick={() => setOpen(!open)}
        />
        {open ? navigation : null}
      </aside>
      <div className="tsui-nav-layout-main">{children}</div>
    </div>
  );
}
