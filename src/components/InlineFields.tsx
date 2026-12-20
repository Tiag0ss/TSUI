import type { ChangeEvent, KeyboardEvent, RefObject } from 'react';

export function InlineTextField({
  value,
  onChange,
  onKeyDown,
  inputRef,
  placeholder,
  autoFocus = false,
}: {
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
  inputRef?: RefObject<HTMLInputElement | null>;
  placeholder?: string;
  autoFocus?: boolean;
}) {
  return (
    <input
      ref={inputRef}
      className="tsui-input"
      value={value}
      placeholder={placeholder}
      autoFocus={autoFocus}
      onChange={onChange}
      onKeyDown={onKeyDown}
    />
  );
}

export function InlineDateField({
  value,
  onChange,
}: {
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  return <input className="tsui-input" type="date" value={value} onChange={onChange} />;
}
