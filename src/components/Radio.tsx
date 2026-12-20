import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';
import { useFieldControl } from './Field';

export function Radio({
  label,
  className,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { label?: ReactNode }) {
  const field = useFieldControl();
  return (
    <label className={cx('tsui-radio', className)}>
      <input
        type="radio"
        {...rest}
        id={rest.id ?? field?.id}
        aria-invalid={field?.invalid || rest['aria-invalid'] || undefined}
        aria-describedby={rest['aria-describedby'] ?? field?.describedBy}
      />
      {label}
    </label>
  );
}
