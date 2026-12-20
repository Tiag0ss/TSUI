import { TextBox } from './TextBox';

export function NumberField({
  value,
  onChange,
  min,
  max,
  step = 1,
  disabled = false,
  id,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  id?: string;
}) {
  const clamp = (next: number) => {
    let result = next;
    if (min != null) result = Math.max(min, result);
    if (max != null) result = Math.min(max, result);
    return result;
  };

  return (
    <div className="tsui-number">
      <button type="button" className="tsui-number-btn" disabled={disabled} onClick={() => onChange(clamp(value - step))} aria-label="Decrease">
        −
      </button>
      <TextBox
        id={id}
        type="number"
        value={Number.isFinite(value) ? value : ''}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        onChange={(event) => onChange(clamp(Number(event.target.value)))}
      />
      <button type="button" className="tsui-number-btn" disabled={disabled} onClick={() => onChange(clamp(value + step))} aria-label="Increase">
        +
      </button>
    </div>
  );
}
