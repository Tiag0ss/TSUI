import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

export function Radio({
  label,
  className,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { label?: ReactNode }) {
  return (
    <label className={cx('tsui-radio', className)}>
      <input type="radio" {...rest} />
      {label}
    </label>
  );
}
