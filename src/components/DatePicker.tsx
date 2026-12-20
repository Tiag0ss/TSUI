import { useMemo, useState } from 'react';
import {
  addMonths,
  formatDisplayDate,
  formatDisplayDateTime,
  formatMonthLabel,
  isIsoInRange,
  monthGrid,
  nextDateRange,
  parseIsoDate,
  previewDateRange,
  rangeDayCount,
  toIsoDate,
} from '../date/calendar';
import { clampTime } from '../lib/time';
import { resolveDynamicDateRange, type DynamicDateKind } from '../lib/dynamicDate';
import { Button } from './Button';
import { CalendarLegend, type CalendarLegendItem } from './DisplayExtras';
import { Icon } from './Icon';
import { IconButton } from './IconButton';
import { DateField } from './DateField';
import { Popover } from './Popover';
import { TextBox } from './TextBox';
import { DigitalClock, TimeClock } from './TimeClock';
import { TimePicker } from './TimePicker';

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

const RANGE_PRESETS: Array<{ kind: DynamicDateKind; label: string }> = [
  { kind: 'today', label: 'Today' },
  { kind: 'last7', label: 'Last 7 days' },
  { kind: 'last30', label: 'Last 30 days' },
  { kind: 'thisMonth', label: 'This month' },
];

function dayClassName({
  iso,
  inMonth,
  value,
  values,
  rangeStart,
  rangeEnd,
}: {
  iso: string;
  inMonth: boolean;
  value?: string;
  values?: string[];
  rangeStart?: string;
  rangeEnd?: string;
}) {
  const today = iso === toIsoDate(new Date());
  const start = rangeStart && iso === rangeStart;
  const end = rangeEnd && iso === rangeEnd;
  const inRange = Boolean(rangeStart && rangeEnd && iso >= rangeStart && iso <= rangeEnd);
  const selected = iso === value || Boolean(values?.includes(iso)) || start || end;
  return [
    'tsui-calendar-day',
    inMonth ? '' : 'is-outside',
    today ? 'is-today' : '',
    inRange ? 'is-in-range' : '',
    start ? 'is-range-start' : '',
    end ? 'is-range-end' : '',
    selected ? 'is-selected' : '',
  ]
    .filter(Boolean)
    .join(' ');
}

function MonthDays({
  cursor,
  value,
  values,
  min,
  max,
  rangeStart,
  rangeEnd,
  onChange,
  onDayHover,
}: {
  cursor: Date;
  value?: string;
  values?: string[];
  min?: string;
  max?: string;
  rangeStart?: string;
  rangeEnd?: string;
  onChange: (iso: string) => void;
  onDayHover?: (iso: string | null) => void;
}) {
  const days = useMemo(() => monthGrid(cursor.getFullYear(), cursor.getMonth()), [cursor]);
  return (
    <>
      <div className="tsui-calendar-week">
        {WEEKDAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="tsui-calendar-grid" onMouseLeave={() => onDayHover?.(null)}>
        {days.map((day) => {
          const disabled = !isIsoInRange(day.iso, min, max);
          return (
            <button
              key={day.iso}
              type="button"
              disabled={disabled}
              className={dayClassName({
                iso: day.iso,
                inMonth: day.inMonth,
                value,
                values,
                rangeStart,
                rangeEnd,
              })}
              onMouseEnter={() => onDayHover?.(day.iso)}
              onClick={() => onChange(day.iso)}
            >
              {day.date.getDate()}
            </button>
          );
        })}
      </div>
    </>
  );
}

export function Calendar({
  value,
  values,
  onChange,
  min,
  max,
  rangeStart,
  rangeEnd,
  legend,
}: {
  value?: string;
  values?: string[];
  onChange: (iso: string) => void;
  min?: string;
  max?: string;
  rangeStart?: string;
  rangeEnd?: string;
  legend?: CalendarLegendItem[];
}) {
  const selected = value ? parseIsoDate(value) : new Date();
  const [cursor, setCursor] = useState(() => new Date(selected.getFullYear(), selected.getMonth(), 1));

  return (
    <div className={`tsui-calendar${rangeStart && rangeEnd ? ' is-range' : ''}`}>
      <div className="tsui-calendar-nav">
        <IconButton label="Previous month" icon={<Icon name="chevron-left" />} onClick={() => setCursor((current) => addMonths(current, -1))} />
        <strong>{formatMonthLabel(cursor)}</strong>
        <IconButton label="Next month" icon={<Icon name="chevron-right" />} onClick={() => setCursor((current) => addMonths(current, 1))} />
      </div>
      <MonthDays value={value} values={values} min={min} max={max} rangeStart={rangeStart} rangeEnd={rangeEnd} cursor={cursor} onChange={onChange} />
      {legend?.length ? <CalendarLegend items={legend} /> : null}
    </div>
  );
}

export type DatePickerVariant = 'popover' | 'field' | 'calendar';

export function DatePicker({
  value,
  onChange,
  min,
  max,
  placeholder = 'Select date',
  variant = 'popover',
  disabled,
  id,
  invalid,
}: {
  value: string;
  onChange: (value: string) => void;
  min?: string;
  max?: string;
  placeholder?: string;
  variant?: DatePickerVariant;
  disabled?: boolean;
  id?: string;
  invalid?: boolean;
}) {
  const [open, setOpen] = useState(false);
  if (variant === 'field') {
    return <DateField value={value} onChange={onChange} min={min} max={max} disabled={disabled} id={id} invalid={invalid} />;
  }
  if (variant === 'calendar') {
    return <Calendar value={value} onChange={onChange} min={min} max={max} />;
  }
  return (
    <Popover
      open={open}
      onClose={() => setOpen(false)}
      anchor={
        <TextBox
          id={id}
          readOnly
          disabled={disabled}
          invalid={invalid}
          value={value}
          placeholder={placeholder}
          onClick={() => {
            if (!disabled) setOpen(true);
          }}
        />
      }
    >
      <Calendar
        value={value}
        min={min}
        max={max}
        onChange={(iso) => {
          onChange(iso);
          setOpen(false);
        }}
      />
    </Popover>
  );
}

export function MultiDatePicker({
  values,
  onChange,
  min,
  max,
  placeholder = 'Select dates',
}: {
  values: string[];
  onChange: (values: string[]) => void;
  min?: string;
  max?: string;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Popover
      open={open}
      onClose={() => setOpen(false)}
      anchor={
        <TextBox
          readOnly
          value={values.join(', ')}
          placeholder={placeholder}
          onClick={() => setOpen(true)}
        />
      }
    >
      <Calendar
        values={values}
        min={min}
        max={max}
        onChange={(iso) => {
          onChange(values.includes(iso) ? values.filter((item) => item !== iso) : [...values, iso].sort());
        }}
      />
    </Popover>
  );
}

export function DateTimePicker({
  date,
  time,
  onChange,
}: {
  date: string;
  time: string;
  onChange: (next: { date: string; time: string }) => void;
}) {
  return (
    <div className="tsui-datetime">
      <DatePicker value={date} onChange={(next) => onChange({ date: next, time })} />
      <TimePicker value={time} onChange={(next) => onChange({ date, time: next })} />
    </div>
  );
}

export function TimeRangePicker({
  start,
  end,
  onChange,
  min,
  max,
  clock = true,
}: {
  start: string;
  end: string;
  onChange: (next: { start: string; end: string }) => void;
  min?: string;
  max?: string;
  clock?: boolean;
}) {
  const [picking, setPicking] = useState<'start' | 'end'>('start');
  const current = picking === 'start' ? start : end;
  return (
    <div className="tsui-timerange">
      <div className="tsui-datetime">
        <TextBox
          type="time"
          value={start}
          onFocus={() => setPicking('start')}
          onChange={(event) => onChange({ start: clampTime(event.target.value, min, max), end })}
        />
        <TextBox
          type="time"
          value={end}
          onFocus={() => setPicking('end')}
          onChange={(event) => onChange({ start, end: clampTime(event.target.value, min, max) })}
        />
      </div>
      {clock ? (
        <div className="tsui-clock-pair">
          <TimeClock
            value={current}
            min={min}
            max={max}
            onChange={(value) => {
              if (picking === 'start') {
                onChange({ start: value, end: compareEnd(value, end) });
                setPicking('end');
              } else {
                onChange({ start, end: value < start ? start : value });
                setPicking('start');
              }
            }}
          />
          <DigitalClock value={current} min={min} max={max} onChange={(value) => (picking === 'start' ? onChange({ start: value, end }) : onChange({ start, end: value }))} />
        </div>
      ) : null}
    </div>
  );
}

function compareEnd(start: string, end: string) {
  return end < start ? start : end;
}

function RangeMonths({
  month,
  onMonthChange,
  rangeStart,
  rangeEnd,
  min,
  max,
  onSelect,
  onDayHover,
}: {
  month: Date;
  onMonthChange: (next: Date) => void;
  rangeStart?: string;
  rangeEnd?: string;
  min?: string;
  max?: string;
  onSelect: (iso: string) => void;
  onDayHover: (iso: string | null) => void;
}) {
  const nextMonth = addMonths(month, 1);
  return (
    <div className="tsui-range-months">
      <div className="tsui-calendar is-range">
        <div className="tsui-calendar-nav">
          <IconButton label="Previous month" icon={<Icon name="chevron-left" />} onClick={() => onMonthChange(addMonths(month, -1))} />
          <strong>{formatMonthLabel(month)}</strong>
          <span className="tsui-calendar-nav-spacer" />
        </div>
        <MonthDays
          cursor={month}
          rangeStart={rangeStart}
          rangeEnd={rangeEnd}
          min={min}
          max={max}
          onChange={onSelect}
          onDayHover={onDayHover}
        />
      </div>
      <div className="tsui-calendar is-range">
        <div className="tsui-calendar-nav">
          <span className="tsui-calendar-nav-spacer" />
          <strong>{formatMonthLabel(nextMonth)}</strong>
          <IconButton label="Next month" icon={<Icon name="chevron-right" />} onClick={() => onMonthChange(addMonths(month, 1))} />
        </div>
        <MonthDays
          cursor={nextMonth}
          rangeStart={rangeStart}
          rangeEnd={rangeEnd}
          min={min}
          max={max}
          onChange={onSelect}
          onDayHover={onDayHover}
        />
      </div>
    </div>
  );
}

function RangeTrigger({
  open,
  icon,
  startLabel,
  endLabel,
  placeholder,
  onClick,
}: {
  open: boolean;
  icon: 'calendar' | 'clock';
  startLabel: string;
  endLabel: string;
  placeholder: string;
  onClick: () => void;
}) {
  const empty = !startLabel && !endLabel;
  return (
    <button type="button" className={`tsui-range-trigger${open ? ' is-open' : ''}`} onClick={onClick}>
      <Icon name={icon} size={16} />
      {empty ? (
        <span className="tsui-range-trigger-placeholder">{placeholder}</span>
      ) : (
        <>
          <span>{startLabel || 'Start'}</span>
          <span className="tsui-range-trigger-sep">→</span>
          <span>{endLabel || 'End'}</span>
        </>
      )}
    </button>
  );
}

export function DateTimeRangePicker({
  startDate,
  startTime,
  endDate,
  endTime,
  onChange,
}: {
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  onChange: (next: { startDate: string; startTime: string; endDate: string; endTime: string }) => void;
}) {
  const [open, setOpen] = useState(false);
  const [picking, setPicking] = useState<'start' | 'end'>('start');
  const [hover, setHover] = useState<string | null>(null);
  const [month, setMonth] = useState(() => {
    const base = startDate ? parseIsoDate(startDate) : new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });
  const preview = previewDateRange(startDate, endDate, hover, picking);
  const days = rangeDayCount(startDate, endDate);

  const close = () => {
    setOpen(false);
    setPicking('start');
    setHover(null);
  };

  return (
    <Popover
      open={open}
      onClose={close}
      anchor={
        <RangeTrigger
          open={open}
          icon="calendar"
          placeholder="Select date and time range"
          startLabel={formatDisplayDateTime(startDate, startTime)}
          endLabel={formatDisplayDateTime(endDate, endTime)}
          onClick={() => {
            if (open) {
              close();
              return;
            }
            const base = startDate ? parseIsoDate(startDate) : new Date();
            setMonth(new Date(base.getFullYear(), base.getMonth(), 1));
            setOpen(true);
          }}
        />
      }
    >
      <div className="tsui-range-panel">
        <div className="tsui-range-presets">
          {RANGE_PRESETS.map((preset) => (
            <button
              key={preset.kind}
              type="button"
              onClick={() => {
                const next = resolveDynamicDateRange(preset.kind);
                onChange({ startDate: next.start, startTime, endDate: next.end, endTime });
                setMonth(new Date(parseIsoDate(next.start).getFullYear(), parseIsoDate(next.start).getMonth(), 1));
                setPicking('start');
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="tsui-range-main">
          <RangeMonths
            month={month}
            onMonthChange={setMonth}
            rangeStart={preview.start}
            rangeEnd={preview.end}
            onDayHover={setHover}
            onSelect={(iso) => {
              const next = nextDateRange(iso, startDate, endDate, picking);
              onChange({ startDate: next.start, startTime, endDate: next.end, endTime });
              setPicking(next.picking);
            }}
          />
          <div className="tsui-range-times">
            <label>
              Start time
              <TextBox type="time" value={startTime} onChange={(event) => onChange({ startDate, startTime: event.target.value, endDate, endTime })} />
            </label>
            <label>
              End time
              <TextBox type="time" value={endTime} onChange={(event) => onChange({ startDate, startTime, endDate, endTime: event.target.value })} />
            </label>
          </div>
          <div className="tsui-range-footer">
            <span>{days ? `${days} day${days === 1 ? '' : 's'}` : 'Pick a start and end date'}</span>
            <Button size="sm" onClick={close}>
              Done
            </Button>
          </div>
        </div>
      </div>
    </Popover>
  );
}

export function DateRangePicker({
  start,
  end,
  onChange,
  min,
  max,
}: {
  start: string;
  end: string;
  onChange: (next: { start: string; end: string }) => void;
  min?: string;
  max?: string;
}) {
  const [open, setOpen] = useState(false);
  const [picking, setPicking] = useState<'start' | 'end'>('start');
  const [hover, setHover] = useState<string | null>(null);
  const [month, setMonth] = useState(() => {
    const base = start ? parseIsoDate(start) : new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });
  const preview = previewDateRange(start, end, hover, picking);
  const days = rangeDayCount(start, end);

  const close = () => {
    setOpen(false);
    setPicking('start');
    setHover(null);
  };

  return (
    <Popover
      open={open}
      onClose={close}
      anchor={
        <RangeTrigger
          open={open}
          icon="calendar"
          placeholder="Select date range"
          startLabel={formatDisplayDate(start)}
          endLabel={formatDisplayDate(end)}
          onClick={() => {
            if (open) {
              close();
              return;
            }
            const base = start ? parseIsoDate(start) : new Date();
            setMonth(new Date(base.getFullYear(), base.getMonth(), 1));
            setOpen(true);
          }}
        />
      }
    >
      <div className="tsui-range-panel">
        <div className="tsui-range-presets">
          {RANGE_PRESETS.map((preset) => (
            <button
              key={preset.kind}
              type="button"
              onClick={() => {
                const next = resolveDynamicDateRange(preset.kind);
                onChange({ start: next.start, end: next.end });
                setMonth(new Date(parseIsoDate(next.start).getFullYear(), parseIsoDate(next.start).getMonth(), 1));
                setPicking('start');
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>
        <div className="tsui-range-main">
          <RangeMonths
            month={month}
            onMonthChange={setMonth}
            rangeStart={preview.start}
            rangeEnd={preview.end}
            min={min}
            max={max}
            onDayHover={setHover}
            onSelect={(iso) => {
              const next = nextDateRange(iso, start, end, picking);
              onChange({ start: next.start, end: next.end });
              setPicking(next.picking);
            }}
          />
          <div className="tsui-range-footer">
            <span>{days ? `${days} day${days === 1 ? '' : 's'}` : 'Pick a start and end date'}</span>
            <Button size="sm" onClick={close}>
              Done
            </Button>
          </div>
        </div>
      </div>
    </Popover>
  );
}

export function todayIso(): string {
  return toIsoDate(new Date());
}
