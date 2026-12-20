import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

export function Link({
  underline = 'hover',
  className,
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  underline?: 'always' | 'hover' | 'none';
  children?: ReactNode;
}) {
  return (
    <a className={cx('tsui-link', `tsui-link-${underline}`, className)} {...rest}>
      {children}
    </a>
  );
}
