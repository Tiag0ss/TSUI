import { useState, type ReactNode } from 'react';
import { Button } from './Button';

export function CollapsibleFilterPanel({
  title = 'Filters',
  activeCount = 0,
  defaultOpen = false,
  children,
  onClear,
  clearLabel = 'Clear',
}: {
  title?: string;
  activeCount?: number;
  defaultOpen?: boolean;
  children: ReactNode;
  onClear?: () => void;
  clearLabel?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="tsui-filter-panel">
      <div className="tsui-filter-header">
        <Button variant="ghost" size="sm" onClick={() => setOpen((v) => !v)}>
          {title}
          {activeCount > 0 ? ` (${activeCount})` : ''}
        </Button>
        {onClear && activeCount > 0 ? (
          <Button variant="ghost" size="sm" onClick={onClear}>
            {clearLabel}
          </Button>
        ) : null}
      </div>
      {open ? <div className="tsui-filter-body">{children}</div> : null}
    </div>
  );
}
