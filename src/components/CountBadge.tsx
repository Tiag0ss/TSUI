import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export function CountBadge({
  count,
  max = 99,
  invisible = false,
  children,
}: {
  count: number;
  max?: number;
  invisible?: boolean;
  children: ReactNode;
}) {
  const hidden = invisible || count <= 0;
  const label = count > max ? `${max}+` : String(count);
  return (
    <span className="tsui-count-badge">
      {children}
      {hidden ? null : <span className={cx('tsui-count-badge-value')}>{label}</span>}
    </span>
  );
}
