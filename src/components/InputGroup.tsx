import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

export function InputGroup({ className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { children?: ReactNode }) {
  return (
    <div className={cx('tsui-input-group', className)} {...rest}>
      {children}
    </div>
  );
}

export function InputGroupAddon({ className, children, ...rest }: HTMLAttributes<HTMLSpanElement> & { children?: ReactNode }) {
  return (
    <span className={cx('tsui-input-addon', className)} {...rest}>
      {children}
    </span>
  );
}
