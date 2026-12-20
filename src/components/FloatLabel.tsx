import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Label } from './Label';

export function FloatLabel({
  label,
  htmlFor,
  variant = 'over',
  children,
}: {
  label: ReactNode;
  htmlFor?: string;
  variant?: 'over' | 'in' | 'on';
  children: ReactNode;
}) {
  return (
    <div className={cx('tsui-float-label', `is-${variant}`)}>
      {children}
      <Label htmlFor={htmlFor}>{label}</Label>
    </div>
  );
}

export function InsetLabel({
  label,
  htmlFor,
  children,
}: {
  label: ReactNode;
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <div className="tsui-inset-label">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}
