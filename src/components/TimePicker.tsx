import { TimeField } from './DateField';
import { DigitalClock, TimeClock } from './TimeClock';
import { TextBox } from './TextBox';

export type TimePickerVariant = 'field' | 'native' | 'clock' | 'digital';

export function TimePicker({
  value,
  onChange,
  variant = 'field',
  min,
  max,
  hour12 = true,
  minuteStep,
  disabled,
  id,
  invalid,
}: {
  value: string;
  onChange: (value: string) => void;
  variant?: TimePickerVariant;
  min?: string;
  max?: string;
  hour12?: boolean;
  minuteStep?: number;
  disabled?: boolean;
  id?: string;
  invalid?: boolean;
}) {
  if (variant === 'native') {
    return (
      <TextBox
        id={id}
        type="time"
        value={value}
        min={min}
        max={max}
        disabled={disabled}
        invalid={invalid}
        onChange={(event) => onChange(event.target.value)}
      />
    );
  }
  if (variant === 'clock') {
    return <TimeClock value={value} onChange={onChange} min={min} max={max} hour12={hour12} />;
  }
  if (variant === 'digital') {
    return <DigitalClock value={value} onChange={onChange} min={min} max={max} minuteStep={minuteStep} />;
  }
  return <TimeField value={value} onChange={onChange} disabled={disabled} id={id} invalid={invalid} />;
}
