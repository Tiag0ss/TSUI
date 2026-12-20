import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

export function Card({ className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { children: ReactNode }) {
  return (
    <div className={cx('tsui-card', className)} {...rest}>
      {children}
    </div>
  );
}
