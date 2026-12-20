import type { InputHTMLAttributes, ReactNode } from 'react';

export function Switch({
  label,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { label?: ReactNode }) {
  return (
    <label className="tsui-switch">
      <input type="checkbox" role="switch" {...rest} />
      <span className="tsui-switch-track">
        <span className="tsui-switch-thumb" />
      </span>
      {label}
    </label>
  );
}
