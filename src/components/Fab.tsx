import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

export function Fab({
  label,
  icon,
  variant = 'circular',
  className,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  icon?: ReactNode;
  variant?: 'circular' | 'extended';
}) {
  return (
    <button type="button" className={cx('tsui-fab', `tsui-fab-${variant}`, className)} aria-label={label} {...rest}>
      {icon}
      {variant === 'extended' ? <span>{label}</span> : null}
    </button>
  );
}
