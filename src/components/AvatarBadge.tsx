import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type AvatarBadgeStatus = 'online' | 'busy' | 'away' | 'offline';

export function AvatarBadge({
  children,
  status,
  count,
  max = 99,
}: {
  children: ReactNode;
  status?: AvatarBadgeStatus;
  count?: number;
  max?: number;
}) {
  const showCount = typeof count === 'number' && count > 0;
  const label = showCount ? (count > max ? `${max}+` : String(count)) : null;
  return (
    <span className="tsui-avatar-badge">
      {children}
      {status ? <span className={cx('tsui-avatar-badge-status', `is-${status}`)} aria-label={status} /> : null}
      {label ? <span className="tsui-avatar-badge-count">{label}</span> : null}
    </span>
  );
}
