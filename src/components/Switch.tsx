import type { InputHTMLAttributes, ReactNode } from 'react';
import { useFieldControl } from './Field';

export function Switch({
  label,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { label?: ReactNode }) {
  const field = useFieldControl();
  return (
    <label className="tsui-switch">
      <input
        type="checkbox"
        role="switch"
        {...rest}
        id={rest.id ?? field?.id}
        aria-invalid={field?.invalid || rest['aria-invalid'] || undefined}
        aria-describedby={rest['aria-describedby'] ?? field?.describedBy}
      />
      <span className="tsui-switch-track">
        <span className="tsui-switch-thumb" />
      </span>
      {label}
    </label>
  );
}
