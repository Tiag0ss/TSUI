export function RangeSlider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  label,
}: {
  value: [number, number];
  onChange: (value: [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  label?: string;
}) {
  const [start, end] = value;
  const span = Math.max(max - min, 1);
  const left = ((start - min) / span) * 100;
  const right = ((end - min) / span) * 100;

  const setStart = (next: number) => onChange([Math.min(next, end), end]);
  const setEnd = (next: number) => onChange([start, Math.max(next, start)]);

  return (
    <div className={`tsui-range${disabled ? ' is-disabled' : ''}`}>
      {label ? <div className="tsui-slider-label">{label}</div> : null}
      <div className="tsui-range-track">
        <span className="tsui-range-fill" style={{ left: `${left}%`, width: `${Math.max(right - left, 0)}%` }} />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={start}
          disabled={disabled}
          aria-label={label ? `${label} start` : 'Range start'}
          onChange={(event) => setStart(Number(event.target.value))}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={end}
          disabled={disabled}
          aria-label={label ? `${label} end` : 'Range end'}
          onChange={(event) => setEnd(Number(event.target.value))}
        />
      </div>
      <div className="tsui-range-values">
        <span>{min}</span>
        <span>
          {start} – {end}
        </span>
        <span>{max}</span>
      </div>
    </div>
  );
}
