import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Icon } from './Icon';

export function Fab({
  label,
  icon,
  variant = 'circular',
  anchor = 'inline',
  className,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  icon?: ReactNode;
  variant?: 'circular' | 'extended';
  anchor?: 'inline' | 'end';
}) {
  return (
    <button
      type="button"
      className={cx('tsui-fab', `tsui-fab-${variant}`, anchor === 'end' && 'tsui-fab-end', className)}
      aria-label={label}
      {...rest}
    >
      {icon ?? <Icon name="plus" size={20} />}
      {variant === 'extended' ? <span>{label}</span> : null}
    </button>
  );
}
