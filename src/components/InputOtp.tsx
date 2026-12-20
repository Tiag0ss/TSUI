import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react';
import { cx } from '../lib/cx';

export function InputOtp({
  value,
  onChange,
  length = 6,
  disabled = false,
  invalid = false,
}: {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  disabled?: boolean;
  invalid?: boolean;
}) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const chars = Array.from({ length }, (_, index) => value[index] ?? '');

  const setAt = (index: number, char: string) => {
    const next = chars.map((item, current) => (current === index ? char : item)).join('').slice(0, length);
    onChange(next.replace(/\s/g, ''));
  };

  const focus = (index: number) => {
    refs.current[Math.max(0, Math.min(length - 1, index))]?.focus();
  };

  const onKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace') {
      event.preventDefault();
      if (chars[index]) setAt(index, '');
      else {
        setAt(index - 1, '');
        focus(index - 1);
      }
    }
    if (event.key === 'ArrowLeft') focus(index - 1);
    if (event.key === 'ArrowRight') focus(index + 1);
  };

  const onPaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData('text').replace(/\s/g, '').slice(0, length);
    onChange(pasted);
    focus(Math.min(pasted.length, length - 1));
  };

  return (
    <div className={cx('tsui-otp', invalid && 'is-invalid')} role="group" aria-label="One-time code">
      {chars.map((char, index) => (
        <input
          key={index}
          ref={(node) => {
            refs.current[index] = node;
          }}
          className="tsui-otp-cell"
          inputMode="numeric"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          maxLength={1}
          value={char}
          disabled={disabled}
          aria-label={`Digit ${index + 1}`}
          onChange={(event) => {
            const next = event.target.value.replace(/\D/g, '').slice(-1);
            setAt(index, next);
            if (next) focus(index + 1);
          }}
          onKeyDown={(event) => onKeyDown(index, event)}
          onPaste={onPaste}
        />
      ))}
    </div>
  );
}
