import { forwardRef, useState, type InputHTMLAttributes } from 'react';
import { Icon } from './Icon';
import { useFieldControl } from './Field';

export type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  preventAutofill?: boolean;
  showLabel?: string;
  hideLabel?: string;
};

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(
  { preventAutofill = false, className, onFocus, readOnly, showLabel = 'Show password', hideLabel = 'Hide password', id, ...rest },
  ref
) {
  const [visible, setVisible] = useState(false);
  const [editable, setEditable] = useState(!preventAutofill);
  const field = useFieldControl();
  const toggleLabel = visible ? hideLabel : showLabel;

  return (
    <div className="tsui-password-wrap">
      <input
        ref={ref}
        type={visible ? 'text' : 'password'}
        className={`tsui-input ${className ?? ''}`.trim()}
        {...rest}
        id={id ?? field?.id}
        readOnly={readOnly || (preventAutofill && !editable)}
        aria-invalid={field?.invalid || rest['aria-invalid'] || undefined}
        aria-describedby={rest['aria-describedby'] ?? field?.describedBy}
        onFocus={(event) => {
          if (preventAutofill && !editable) setEditable(true);
          onFocus?.(event);
        }}
        autoComplete={rest.autoComplete ?? 'current-password'}
      />
      <button
        type="button"
        className="tsui-password-toggle"
        aria-label={toggleLabel}
        title={toggleLabel}
        onClick={() => setVisible((v) => !v)}
      >
        <Icon name={visible ? 'eye-off' : 'eye'} size={16} />
      </button>
    </div>
  );
});
