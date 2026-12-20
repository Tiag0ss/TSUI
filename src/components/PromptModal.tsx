import { useEffect, useState } from 'react';
import { Button } from './Button';
import { Field } from './Field';
import { Modal } from './Modal';
import { TextArea } from './TextArea';
import { TextBox } from './TextBox';

export function PromptModal({
  open,
  title,
  label,
  placeholder,
  initialValue = '',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  hint,
  multiline = false,
  inputType = 'text',
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  label: string;
  placeholder?: string;
  initialValue?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  hint?: string;
  multiline?: boolean;
  inputType?: 'text' | 'password';
  onConfirm: (value: string) => void;
  onCancel: () => void;
}) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    if (open) setValue(initialValue);
  }, [open, initialValue]);

  return (
    <Modal
      open={open}
      title={title}
      onClose={onCancel}
      size="sm"
      footer={
        <>
          <Button variant="ghost" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button onClick={() => onConfirm(value)}>{confirmLabel}</Button>
        </>
      }
    >
      <Field label={label} hint={hint}>
        {multiline ? (
          <TextArea value={value} placeholder={placeholder} onChange={(e) => setValue(e.target.value)} />
        ) : (
          <TextBox
            type={inputType}
            value={value}
            placeholder={placeholder}
            onChange={(e) => setValue(e.target.value)}
          />
        )}
      </Field>
    </Modal>
  );
}
