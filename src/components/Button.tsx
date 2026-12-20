import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'toolbar';
export type ButtonSize = 'sm' | 'md';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: ReactNode;
  badge?: ReactNode;
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  badge,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx('tsui-btn', `tsui-btn-${variant}`, variant !== 'toolbar' && `tsui-btn-${size}`, className)}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? <span className="tsui-spinner" aria-hidden /> : icon}
      {children}
      {badge ? <span className="tsui-btn-badge">{badge}</span> : null}
    </button>
  );
}
