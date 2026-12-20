import type { ReactNode } from 'react';
import { Label } from './Label';

export function Field({
  label,
  htmlFor,
  required,
  hint,
  error,
  children,
}: {
  label: ReactNode;
  htmlFor?: string;
  required?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="tsui-field">
      <Label htmlFor={htmlFor} required={required}>
        {label}
      </Label>
      {children}
      {hint && !error ? <div className="tsui-hint">{hint}</div> : null}
      {error ? <div className="tsui-error">{error}</div> : null}
    </div>
  );
}
