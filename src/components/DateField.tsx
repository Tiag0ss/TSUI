import { useEffect, useLayoutEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import {
  applyDateDigit,
  applyTimeDigit,
  commitDateParts,
  formatDateSection,
  incrementDateParts,
  incrementTimeParts,
  isoToDateParts,
  timePartsToValue,
  timeToParts,
  type DateFieldParts,
  type TimeFieldParts,
} from '../date/field';
import { cx } from '../lib/cx';

type DateSection = keyof DateFieldParts;
type TimeSection = keyof TimeFieldParts;

const DATE_SECTIONS: DateSection[] = ['day', 'month', 'year'];
const TIME_SECTIONS: TimeSection[] = ['hours', 'minutes'];

function isDigit(key: string) {
  return key.length === 1 && key >= '0' && key <= '9';
}

function focusSection(root: HTMLElement | null, section: string) {
  root?.querySelector<HTMLElement>(`[data-section="${section}"]`)?.focus();
}

export function DateField({
  value,
  onChange,
  min,
  max,
  disabled,
  id,
  invalid,
}: {
  value: string;
  onChange: (value: string) => void;
  min?: string;
  max?: string;
  disabled?: boolean;
  id?: string;
  invalid?: boolean;
}) {
  const [parts, setParts] = useState<DateFieldParts>(() => isoToDateParts(value));
  const [active, setActive] = useState<DateSection>('day');
  const [buffer, setBuffer] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const emitted = useRef(value);

  useEffect(() => {
    if (value === emitted.current) return;
    emitted.current = value;
    setParts(isoToDateParts(value));
    setBuffer('');
  }, [value]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (document.activeElement !== root && !root.contains(document.activeElement)) return;
    focusSection(root, active);
  }, [active]);

  const commit = (next: DateFieldParts) => {
    setParts(next);
    const iso = commitDateParts(next, min, max);
    if (iso) {
      emitted.current = iso;
      onChange(iso);
    }
    if (next.day == null && next.month == null && next.year == null) {
      emitted.current = '';
      onChange('');
    }
  };

  const move = (delta: number) => {
    const index = DATE_SECTIONS.indexOf(active);
    const next = DATE_SECTIONS[index + delta];
    if (!next) return;
    setActive(next);
    setBuffer('');
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      move(-1);
      return;
    }
    if (event.key === 'ArrowRight' || event.key === '/') {
      event.preventDefault();
      move(1);
      return;
    }
    if (event.key === 'Home') {
      event.preventDefault();
      setActive('day');
      setBuffer('');
      return;
    }
    if (event.key === 'End') {
      event.preventDefault();
      setActive('year');
      setBuffer('');
      return;
    }
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      commit(incrementDateParts(parts, active, event.key === 'ArrowUp' ? 1 : -1));
      setBuffer('');
      return;
    }
    if (event.key === 'Backspace' || event.key === 'Delete') {
      event.preventDefault();
      commit({ ...parts, [active]: null });
      setBuffer('');
      return;
    }
    if (isDigit(event.key)) {
      event.preventDefault();
      const next = applyDateDigit(parts, active, Number(event.key), buffer);
      setBuffer(next.buffer);
      if (next.buffer) setParts(next.parts);
      else commit(next.parts);
      if (next.advance) move(1);
    }
  };

  const onRootFocus = (event: FocusEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    focusSection(rootRef.current, active);
  };

  return (
    <div
      ref={rootRef}
      id={id}
      className={cx('tsui-date-field', disabled && 'is-disabled', invalid && 'is-invalid')}
      role="group"
      aria-label="Date"
      aria-invalid={invalid || undefined}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : 0}
      onKeyDown={onKeyDown}
      onFocus={onRootFocus}
    >
      {DATE_SECTIONS.map((section, index) => {
        const width = section === 'year' ? 4 : 2;
        const placeholder = section === 'year' ? 'YYYY' : section === 'month' ? 'MM' : 'DD';
        const valueNow = parts[section];
        return (
          <span key={section} className="tsui-date-field-part">
            {index > 0 ? <span className="tsui-date-field-sep">/</span> : null}
            <span
              role="spinbutton"
              data-section={section}
              tabIndex={-1}
              className={cx('tsui-date-field-section', active === section && 'is-active', valueNow == null && 'is-empty')}
              aria-label={section}
              aria-valuemin={1}
              aria-valuemax={section === 'year' ? 9999 : section === 'month' ? 12 : 31}
              aria-valuenow={valueNow ?? undefined}
              aria-valuetext={valueNow == null ? placeholder : formatDateSection(valueNow, width, placeholder)}
              onFocus={() => {
                setActive(section);
                setBuffer('');
              }}
              onClick={() => {
                setActive(section);
                setBuffer('');
                focusSection(rootRef.current, section);
              }}
            >
              {formatDateSection(valueNow, width, placeholder)}
            </span>
          </span>
        );
      })}
    </div>
  );
}

export function TimeField({
  value,
  onChange,
  disabled,
  id,
  invalid,
}: {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  id?: string;
  invalid?: boolean;
}) {
  const [parts, setParts] = useState<TimeFieldParts>(() => timeToParts(value));
  const [active, setActive] = useState<TimeSection>('hours');
  const [buffer, setBuffer] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const emitted = useRef(value);

  useEffect(() => {
    if (value === emitted.current) return;
    emitted.current = value;
    setParts(timeToParts(value));
    setBuffer('');
  }, [value]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (document.activeElement !== root && !root.contains(document.activeElement)) return;
    focusSection(root, active);
  }, [active]);

  const commit = (next: TimeFieldParts) => {
    setParts(next);
    const formatted = timePartsToValue(next);
    if (formatted) {
      emitted.current = formatted;
      onChange(formatted);
    }
    if (next.hours == null && next.minutes == null) {
      emitted.current = '';
      onChange('');
    }
  };

  const move = (delta: number) => {
    const index = TIME_SECTIONS.indexOf(active);
    const next = TIME_SECTIONS[index + delta];
    if (!next) return;
    setActive(next);
    setBuffer('');
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      move(-1);
      return;
    }
    if (event.key === 'ArrowRight' || event.key === ':') {
      event.preventDefault();
      move(1);
      return;
    }
    if (event.key === 'Home') {
      event.preventDefault();
      setActive('hours');
      setBuffer('');
      return;
    }
    if (event.key === 'End') {
      event.preventDefault();
      setActive('minutes');
      setBuffer('');
      return;
    }
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      commit(incrementTimeParts(parts, active, event.key === 'ArrowUp' ? 1 : -1));
      setBuffer('');
      return;
    }
    if (event.key === 'Backspace' || event.key === 'Delete') {
      event.preventDefault();
      commit({ ...parts, [active]: null });
      setBuffer('');
      return;
    }
    if (isDigit(event.key)) {
      event.preventDefault();
      const next = applyTimeDigit(parts, active, Number(event.key), buffer);
      setBuffer(next.buffer);
      commit(next.parts);
      if (next.advance) move(1);
    }
  };

  const onRootFocus = (event: FocusEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    focusSection(rootRef.current, active);
  };

  return (
    <div
      ref={rootRef}
      id={id}
      className={cx('tsui-date-field', 'is-time', disabled && 'is-disabled', invalid && 'is-invalid')}
      role="group"
      aria-label="Time"
      aria-invalid={invalid || undefined}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : 0}
      onKeyDown={onKeyDown}
      onFocus={onRootFocus}
    >
      {TIME_SECTIONS.map((section, index) => {
        const valueNow = parts[section];
        const placeholder = section === 'hours' ? 'HH' : 'MM';
        return (
          <span key={section} className="tsui-date-field-part">
            {index > 0 ? <span className="tsui-date-field-sep">:</span> : null}
            <span
              role="spinbutton"
              data-section={section}
              tabIndex={-1}
              className={cx('tsui-date-field-section', active === section && 'is-active', valueNow == null && 'is-empty')}
              aria-label={section}
              aria-valuemin={0}
              aria-valuemax={section === 'hours' ? 23 : 59}
              aria-valuenow={valueNow ?? undefined}
              aria-valuetext={valueNow == null ? placeholder : String(valueNow).padStart(2, '0')}
              onFocus={() => {
                setActive(section);
                setBuffer('');
              }}
              onClick={() => {
                setActive(section);
                setBuffer('');
                focusSection(rootRef.current, section);
              }}
            >
              {valueNow == null ? placeholder : String(valueNow).padStart(2, '0')}
            </span>
          </span>
        );
      })}
    </div>
  );
}
