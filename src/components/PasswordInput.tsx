import { forwardRef, useState, type InputHTMLAttributes } from 'react';
import { Icon } from './Icon';

export type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  preventAutofill?: boolean;
};

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(
  { preventAutofill = false, className, onFocus, readOnly, ...rest },
  ref
) {
  const [visible, setVisible] = useState(false);
  const [editable, setEditable] = useState(!preventAutofill);

  return (
    <div className="tsui-password-wrap">
      <input
        ref={ref}
        type={visible ? 'text' : 'password'}
        className={`tsui-input ${className ?? ''}`.trim()}
        readOnly={readOnly || (preventAutofill && !editable)}
        onFocus={(event) => {
          if (preventAutofill && !editable) setEditable(true);
          onFocus?.(event);
        }}
        autoComplete={rest.autoComplete ?? 'current-password'}
        {...rest}
      />
      <button
        type="button"
        className="tsui-password-toggle"
        aria-label={visible ? 'Hide password' : 'Show password'}
        title={visible ? 'Hide password' : 'Show password'}
        onClick={() => setVisible((v) => !v)}
      >
        <Icon name={visible ? 'eye-off' : 'eye'} size={16} />
      </button>
    </div>
  );
});
