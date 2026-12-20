import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

export function Badge({
  color,
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLSpanElement> & { color?: string; children: ReactNode }) {
  return (
    <span
      className={cx('tsui-badge', className)}
      style={
        color
          ? {
              background: `${color}22`,
              borderColor: `${color}66`,
              color,
            }
          : undefined
      }
      {...rest}
    >
      {children}
    </span>
  );
}
