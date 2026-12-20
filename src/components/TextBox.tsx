import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { useFieldControl } from './Field';

export type TextBoxProps = InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean;
  prefix?: ReactNode;
  suffix?: ReactNode;
};

export const TextBox = forwardRef<HTMLInputElement, TextBoxProps>(function TextBox(
  { invalid, prefix, suffix, className, id, ...rest },
  ref
) {
  const field = useFieldControl();
  const input = (
    <input
      ref={ref}
      className={cx('tsui-input', className)}
      {...rest}
      id={id ?? field?.id}
      aria-invalid={invalid || field?.invalid || rest['aria-invalid'] || undefined}
      aria-describedby={rest['aria-describedby'] ?? field?.describedBy}
    />
  );
  if (!prefix && !suffix) return input;
  return (
    <div className="tsui-input-wrap">
      {prefix}
      {input}
      {suffix}
    </div>
  );
});
