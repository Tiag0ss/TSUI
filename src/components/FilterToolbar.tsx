import { useState, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Button } from './Button';
import { Icon } from './Icon';

export function FilterToolbar({
  children,
  actions,
  applied,
  title = 'Filters',
  activeCount = 0,
  onClear,
  clearLabel = 'Clear',
  hideLabel = 'Hide filters',
  showLabel = 'Show filters',
  collapsible = false,
  defaultOpen = true,
}: {
  children: ReactNode;
  actions?: ReactNode;
  applied?: ReactNode;
  title?: ReactNode;
  activeCount?: number;
  onClear?: () => void;
  clearLabel?: string;
  hideLabel?: string;
  showLabel?: string;
  collapsible?: boolean;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const expanded = !collapsible || open;

  return (
    <section className={cx('tsui-filter-toolbar', expanded ? 'is-open' : 'is-collapsed')}>
      <div className="tsui-filter-toolbar-header">
        <div className="tsui-filter-toolbar-title">
          <Icon name="funnel" size={15} />
          <strong>{title}</strong>
          {activeCount > 0 ? <span className="tsui-filter-toolbar-count">{activeCount}</span> : null}
        </div>
        <div className="tsui-filter-toolbar-header-actions">
          {onClear && activeCount > 0 ? (
            <Button variant="ghost" size="sm" onClick={onClear}>
              {clearLabel}
            </Button>
          ) : null}
          {collapsible ? (
            <Button variant="ghost" size="sm" onClick={() => setOpen((value) => !value)}>
              {expanded ? hideLabel : showLabel}
            </Button>
          ) : null}
        </div>
      </div>
      {expanded ? (
        <div className="tsui-filter-toolbar-body">
          <div className="tsui-filter-toolbar-fields">{children}</div>
          {actions ? <div className="tsui-filter-toolbar-actions">{actions}</div> : null}
        </div>
      ) : null}
      {applied ? <div className="tsui-filter-toolbar-applied">{applied}</div> : null}
    </section>
  );
}

export function FilterToolbarField({
  label,
  children,
}: {
  label: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="tsui-filter-toolbar-field">
      <span className="tsui-filter-toolbar-label">{label}</span>
      {children}
    </div>
  );
}
