import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

export function ButtonGroup({
  orientation = 'horizontal',
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement> & {
  orientation?: 'horizontal' | 'vertical';
  children?: ReactNode;
}) {
  return (
    <div className={cx('tsui-btn-group', `tsui-btn-group-${orientation}`, className)} role="group" {...rest}>
      {children}
    </div>
  );
}
