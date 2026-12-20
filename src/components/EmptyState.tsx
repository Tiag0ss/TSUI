import type { ReactNode } from 'react';
import { Button } from './Button';

export function EmptyState({
  icon,
  title,
  message,
  primaryAction,
  secondaryAction,
}: {
  icon?: ReactNode;
  title: string;
  message: string;
  primaryAction?: { label: string; onClick: () => void };
  secondaryAction?: { label: string; onClick: () => void };
}) {
  return (
    <div className="tsui-empty">
      <div>{icon ?? '∅'}</div>
      <h3>{title}</h3>
      <p>{message}</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
        {primaryAction ? <Button onClick={primaryAction.onClick}>{primaryAction.label}</Button> : null}
        {secondaryAction ? (
          <Button variant="secondary" onClick={secondaryAction.onClick}>
            {secondaryAction.label}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
