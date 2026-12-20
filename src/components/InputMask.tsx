import { forwardRef, type InputHTMLAttributes } from 'react';
import { applyMask, maskComplete, unmask } from '../lib/mask';
import { cx } from '../lib/cx';

export type InputMaskProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> & {
  mask: string;
  value: string;
  onChange: (value: string, masked: string) => void;
  slotChar?: string;
  unmask?: boolean;
  invalid?: boolean;
};

export const InputMask = forwardRef<HTMLInputElement, InputMaskProps>(function InputMask(
  { mask, value, onChange, slotChar = '_', unmask: emitUnmasked = true, invalid, className, onBlur, ...rest },
  ref,
) {
  const masked = applyMask(value, mask, slotChar);
  return (
    <input
      ref={ref}
      className={cx('tsui-input', className)}
      value={masked}
      aria-invalid={invalid || undefined}
      inputMode={mask.includes('9') && !mask.includes('a') && !mask.includes('*') ? 'numeric' : undefined}
      onChange={(event) => {
        const nextMasked = applyMask(event.target.value, mask, slotChar);
        onChange(emitUnmasked ? unmask(nextMasked, mask, slotChar) : nextMasked, nextMasked);
      }}
      onBlur={(event) => {
        if (!maskComplete(masked, mask, slotChar) && unmask(masked, mask, slotChar) === '') {
          onChange('', applyMask('', mask, slotChar));
        }
        onBlur?.(event);
      }}
      {...rest}
    />
  );
});
