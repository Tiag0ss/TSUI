import { useRef, type KeyboardEvent, type PointerEvent } from 'react';

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function valueFromPointer(event: PointerEvent<SVGSVGElement>, min: number, max: number) {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height / 2;
  let angle = (Math.atan2(y, x) * 180) / Math.PI + 90;
  if (angle < 0) angle += 360;
  const start = 225;
  let relative = angle - start;
  if (relative < 0) relative += 360;
  const sweep = 270;
  const ratio = clamp(relative > sweep ? (relative - sweep > 45 ? 0 : 1) : relative / sweep, 0, 1);
  return min + ratio * (max - min);
}

export function Knob({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  size = 120,
  label = 'Value',
  disabled = false,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  size?: number;
  label?: string;
  disabled?: boolean;
}) {
  const dragging = useRef(false);
  const ratio = (clamp(value, min, max) - min) / (max - min || 1);
  const angle = 225 + ratio * 270;
  const rad = ((angle - 90) * Math.PI) / 180;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 10;
  const hx = cx + Math.cos(rad) * radius;
  const hy = cy + Math.sin(rad) * radius;

  const commit = (next: number) => {
    const snapped = Math.round(next / step) * step;
    onChange(clamp(Number(snapped.toFixed(4)), min, max));
  };

  const onKeyDown = (event: KeyboardEvent<SVGSVGElement>) => {
    if (disabled) return;
    if (event.key === 'ArrowUp' || event.key === 'ArrowRight') {
      event.preventDefault();
      commit(value + step);
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') {
      event.preventDefault();
      commit(value - step);
    }
    if (event.key === 'Home') commit(min);
    if (event.key === 'End') commit(max);
  };

  return (
    <svg
      className="tsui-knob"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-disabled={disabled || undefined}
      onKeyDown={onKeyDown}
      onPointerDown={(event) => {
        if (disabled) return;
        dragging.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        commit(valueFromPointer(event, min, max));
      }}
      onPointerMove={(event) => {
        if (!dragging.current || disabled) return;
        commit(valueFromPointer(event, min, max));
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
    >
      <circle className="tsui-knob-track" cx={cx} cy={cy} r={radius} pathLength={100} strokeDasharray="75 100" transform={`rotate(135 ${cx} ${cy})`} />
      <circle className="tsui-knob-value" cx={cx} cy={cy} r={radius} pathLength={100} strokeDasharray={`${ratio * 75} 100`} transform={`rotate(135 ${cx} ${cy})`} />
      <circle className="tsui-knob-handle" cx={hx} cy={hy} r={6} />
      <text className="tsui-knob-text" x={cx} y={cy} textAnchor="middle" dominantBaseline="middle">
        {value}
      </text>
    </svg>
  );
}
