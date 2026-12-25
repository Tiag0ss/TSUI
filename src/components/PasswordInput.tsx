import { forwardRef, useLayoutEffect, useRef, useState, type InputHTMLAttributes, type Ref } from 'react';
import { Icon } from './Icon';
import { useFieldControl } from './Field';

export type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  preventAutofill?: boolean;
  showLabel?: string;
  hideLabel?: string;
};

function assignRef<T>(ref: Ref<T> | undefined, node: T | null) {
  if (typeof ref === 'function') ref(node);
  else if (ref) ref.current = node;
}

function toInputValue(value: PasswordInputProps['value']): string {
  if (value == null) return '';
  if (Array.isArray(value)) return value.join('');
  return String(value);
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(
  {
    preventAutofill = false,
    className,
    onFocus,
    readOnly,
    showLabel = 'Show password',
    hideLabel = 'Hide password',
    id,
    value,
    defaultValue,
    ...rest
  },
  ref
) {
  const [visible, setVisible] = useState(false);
  const [editable, setEditable] = useState(!preventAutofill);
  const field = useFieldControl();
  const toggleLabel = visible ? hideLabel : showLabel;
  const innerRef = useRef<HTMLInputElement | null>(null);
  const seeded = useRef(false);

  const setRefs = (node: HTMLInputElement | null) => {
    innerRef.current = node;
    assignRef(ref, node);
  };

  useLayoutEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    if (value !== undefined) {
      const next = toInputValue(value);
      if (el.value !== next) el.value = next;
    } else if (!seeded.current) {
      if (defaultValue != null) el.value = toInputValue(defaultValue);
      seeded.current = true;
    }
    if (el.hasAttribute('value')) el.removeAttribute('value');
  });

  return (
    <div className="tsui-password-wrap">
      <input
        ref={setRefs}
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
