import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../lib/cx';

export type TextBoxProps = InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean;
  prefix?: ReactNode;
  suffix?: ReactNode;
};

export const TextBox = forwardRef<HTMLInputElement, TextBoxProps>(function TextBox(
  { invalid, prefix, suffix, className, ...rest },
  ref
) {
  const input = (
    <input
      ref={ref}
      className={cx('tsui-input', className)}
      aria-invalid={invalid || undefined}
      {...rest}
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
