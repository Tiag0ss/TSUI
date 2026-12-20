import type { LabelHTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

export type LabelProps = LabelHTMLAttributes<HTMLLabelElement> & {
  required?: boolean;
  hint?: ReactNode;
};

export function Label({ required, hint, className, children, ...rest }: LabelProps) {
  return (
    <>
      <label className={cx('tsui-label', required && 'tsui-label-required', className)} {...rest}>
        {children}
      </label>
      {hint ? <div className="tsui-hint">{hint}</div> : null}
    </>
  );
}
