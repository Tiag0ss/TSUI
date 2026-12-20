import { TextBox } from './TextBox';
import { useFieldControl } from './Field';

export function NumberField({
  value,
  onChange,
  min,
  max,
  step = 1,
  disabled = false,
  id,
  decreaseLabel = 'Decrease',
  increaseLabel = 'Increase',
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  id?: string;
  decreaseLabel?: string;
  increaseLabel?: string;
}) {
  const field = useFieldControl();
  const clamp = (next: number) => {
    let result = next;
    if (min != null) result = Math.max(min, result);
    if (max != null) result = Math.min(max, result);
    return result;
  };

  return (
    <div className="tsui-number">
      <button type="button" className="tsui-number-btn" disabled={disabled} onClick={() => onChange(clamp(value - step))} aria-label={decreaseLabel}>
        −
      </button>
      <TextBox
        id={id ?? field?.id}
        type="number"
        value={Number.isFinite(value) ? value : ''}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        onChange={(event) => onChange(clamp(Number(event.target.value)))}
      />
      <button type="button" className="tsui-number-btn" disabled={disabled} onClick={() => onChange(clamp(value + step))} aria-label={increaseLabel}>
        +
      </button>
    </div>
  );
}
