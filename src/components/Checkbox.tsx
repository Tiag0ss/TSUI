import { useEffect, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { useFieldControl } from './Field';

export function Checkbox({
  label,
  indeterminate = false,
  className,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { label?: ReactNode; indeterminate?: boolean }) {
  const ref = useRef<HTMLInputElement>(null);
  const field = useFieldControl();

  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label className={cx('tsui-check', className)}>
      <input
        ref={ref}
        type="checkbox"
        {...rest}
        id={rest.id ?? field?.id}
        aria-invalid={field?.invalid || rest['aria-invalid'] || undefined}
        aria-describedby={rest['aria-describedby'] ?? field?.describedBy}
      />
      {label}
    </label>
  );
}
