import { useState, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Button } from './Button';
import { Icon } from './Icon';

export function FilterBar({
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
    <section className={cx('tsui-filter-bar', expanded ? 'is-open' : 'is-collapsed')}>
      <div className="tsui-filter-bar-header">
        <div className="tsui-filter-bar-title">
          <Icon name="funnel" size={15} />
          <strong>{title}</strong>
          {activeCount > 0 ? <span className="tsui-filter-bar-count">{activeCount}</span> : null}
        </div>
        <div className="tsui-filter-bar-header-actions">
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
        <div className="tsui-filter-bar-body">
          <div className="tsui-filter-bar-fields">{children}</div>
          {actions ? <div className="tsui-filter-bar-actions">{actions}</div> : null}
        </div>
      ) : null}
      {applied ? <div className="tsui-filter-bar-applied">{applied}</div> : null}
    </section>
  );
}

export function FilterBarField({
  label,
  children,
}: {
  label: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="tsui-filter-bar-field">
      <span className="tsui-filter-bar-label">{label}</span>
      {children}
    </div>
  );
}
