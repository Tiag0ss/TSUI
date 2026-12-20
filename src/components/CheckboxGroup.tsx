import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

export function CheckboxGroup({
  direction = 'column',
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement> & {
  direction?: 'row' | 'column';
  children?: ReactNode;
}) {
  return (
    <div className={cx('tsui-check-group', `tsui-check-group-${direction}`, className)} role="group" {...rest}>
      {children}
    </div>
  );
}
