import { useEffect, useMemo, useRef, useState } from 'react';
import { clampTime, formatTime, parseTime } from '../lib/time';
import { cx } from '../lib/cx';

type ClockView = 'hours' | 'minutes';

function hourLabel(hours: number) {
  const display = hours % 12;
  return display === 0 ? 12 : display;
}

export function TimeClock({
  value,
  onChange,
  min,
  max,
}: {
  value: string;
  onChange: (value: string) => void;
  min?: string;
  max?: string;
}) {
  const parsed = parseTime(value);
  const [view, setView] = useState<ClockView>('hours');
  const size = 220;
  const center = size / 2;
  const radius = 88;

  const ticks = useMemo(() => {
    if (view === 'hours') {
      return Array.from({ length: 12 }, (_, index) => {
        const hour = index === 0 ? 12 : index;
        const meridiem = parsed.hours >= 12;
        const valueHours = meridiem ? (hour === 12 ? 12 : hour + 12) : hour === 12 ? 0 : hour;
        return { key: String(hour), label: String(hour), valueHours, minutes: parsed.minutes, angle: (hour % 12) * 30 };
      });
    }
    return Array.from({ length: 12 }, (_, index) => {
      const minutes = index * 5;
      return { key: String(minutes), label: String(minutes).padStart(2, '0'), valueHours: parsed.hours, minutes, angle: minutes * 6 };
    });
  }, [parsed.hours, parsed.minutes, view]);

  const handAngle = view === 'hours' ? (parsed.hours % 12) * 30 + parsed.minutes * 0.5 : parsed.minutes * 6;
  const handRad = ((handAngle - 90) * Math.PI) / 180;
  const handX = center + Math.cos(handRad) * (radius - 18);
  const handY = center + Math.sin(handRad) * (radius - 18);

  return (
    <div className="tsui-clock">
      <div className="tsui-clock-readout">
        <button type="button" className={cx('tsui-clock-part', view === 'hours' && 'is-active')} onClick={() => setView('hours')}>
          {String(parsed.hours).padStart(2, '0')}
        </button>
        <span>:</span>
        <button type="button" className={cx('tsui-clock-part', view === 'minutes' && 'is-active')} onClick={() => setView('minutes')}>
          {String(parsed.minutes).padStart(2, '0')}
        </button>
        <div className="tsui-clock-meridiem">
          <button
            type="button"
            className={cx(parsed.hours < 12 && 'is-active')}
            onClick={() => onChange(clampTime(formatTime(parsed.hours % 12, parsed.minutes), min, max))}
          >
            AM
          </button>
          <button
            type="button"
            className={cx(parsed.hours >= 12 && 'is-active')}
            onClick={() => onChange(clampTime(formatTime((parsed.hours % 12) + 12, parsed.minutes), min, max))}
          >
            PM
          </button>
        </div>
      </div>
      <svg className="tsui-clock-face" viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Time clock">
        <circle cx={center} cy={center} r={radius + 14} className="tsui-clock-disc" />
        <line x1={center} y1={center} x2={handX} y2={handY} className="tsui-clock-hand" />
        <circle cx={center} cy={center} r="4" className="tsui-clock-hub" />
        {ticks.map((tick) => {
          const rad = ((tick.angle - 90) * Math.PI) / 180;
          const x = center + Math.cos(rad) * radius;
          const y = center + Math.sin(rad) * radius;
          const selected = view === 'hours' ? hourLabel(parsed.hours) === Number(tick.label) : parsed.minutes === tick.minutes;
          return (
            <g key={tick.key}>
              <circle
                cx={x}
                cy={y}
                r="16"
                className={cx('tsui-clock-tick', selected && 'is-selected')}
                onClick={() => {
                  onChange(clampTime(formatTime(tick.valueHours, tick.minutes), min, max));
                  if (view === 'hours') setView('minutes');
                }}
              />
              <text x={x} y={y + 4} textAnchor="middle" className={cx('tsui-clock-tick-label', selected && 'is-selected')}>
                {tick.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function useSelectedIntoView(selected: number) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const col = ref.current;
    const item = col?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!col || !item) return;
    const colRect = col.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    col.scrollTop += itemRect.top + itemRect.height / 2 - (colRect.top + colRect.height / 2);
  }, [selected]);
  return ref;
}

export function DigitalClock({
  value,
  onChange,
  min,
  max,
  minuteStep = 5,
}: {
  value: string;
  onChange: (value: string) => void;
  min?: string;
  max?: string;
  minuteStep?: number;
}) {
  const parsed = parseTime(value);
  const hours = Array.from({ length: 24 }, (_, index) => index);
  const minutes = Array.from({ length: Math.ceil(60 / minuteStep) }, (_, index) => index * minuteStep);
  const hoursRef = useSelectedIntoView(parsed.hours);
  const minutesRef = useSelectedIntoView(parsed.minutes);
  return (
    <div className="tsui-digital-clock">
      <div className="tsui-digital-clock-readout">{formatTime(parsed.hours, parsed.minutes)}</div>
      <div className="tsui-digital-clock-cols">
        <div className="tsui-digital-clock-col" role="listbox" aria-label="Hours" ref={hoursRef}>
          <div className="tsui-digital-clock-caption">Hours</div>
          {hours.map((hour) => (
            <button
              key={hour}
              type="button"
              role="option"
              aria-selected={parsed.hours === hour}
              className={cx('tsui-digital-clock-item', parsed.hours === hour && 'is-selected')}
              onClick={() => onChange(clampTime(formatTime(hour, parsed.minutes), min, max))}
            >
              {String(hour).padStart(2, '0')}
            </button>
          ))}
        </div>
        <div className="tsui-digital-clock-col" role="listbox" aria-label="Minutes" ref={minutesRef}>
          <div className="tsui-digital-clock-caption">Minutes</div>
          {minutes.map((minute) => (
            <button
              key={minute}
              type="button"
              role="option"
              aria-selected={parsed.minutes === minute}
              className={cx('tsui-digital-clock-item', parsed.minutes === minute && 'is-selected')}
              onClick={() => onChange(clampTime(formatTime(parsed.hours, minute), min, max))}
            >
              {String(minute).padStart(2, '0')}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
