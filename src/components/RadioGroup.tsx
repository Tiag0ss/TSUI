import { cx } from '../lib/cx';
import { Radio } from './Radio';

export type RadioOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export function RadioGroup({
  name,
  value,
  options,
  onChange,
  direction = 'column',
  className,
}: {
  name: string;
  value: string;
  options: RadioOption[];
  onChange: (value: string) => void;
  direction?: 'row' | 'column';
  className?: string;
}) {
  return (
    <div className={cx('tsui-radio-group', `tsui-radio-group-${direction}`, className)} role="radiogroup">
      {options.map((option) => (
        <Radio
          key={option.value}
          name={name}
          label={option.label}
          value={option.value}
          checked={value === option.value}
          disabled={option.disabled}
          onChange={() => onChange(option.value)}
        />
      ))}
    </div>
  );
}
