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
import { useFieldControl } from './Field';

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

export type DatePickerLabels = {
  weekdays?: string[];
  previousMonth?: string;
  nextMonth?: string;
  today?: string;
  last7?: string;
  last30?: string;
  thisMonth?: string;
  start?: string;
  end?: string;
  pickRange?: string;
  day?: string;
  days?: string;
  done?: string;
  startTime?: string;
  endTime?: string;
  rangePlaceholder?: string;
  dateTimeRangePlaceholder?: string;
};

const RANGE_PRESETS: Array<{ kind: DynamicDateKind; label: string }> = [
  { kind: 'today', label: 'Today' },
  { kind: 'last7', label: 'Last 7 days' },
  { kind: 'last30', label: 'Last 30 days' },
  { kind: 'thisMonth', label: 'This month' },
];

function presetLabel(kind: DynamicDateKind, fallback: string, labels?: DatePickerLabels) {
  if (kind === 'today') return labels?.today ?? fallback;
  if (kind === 'last7') return labels?.last7 ?? fallback;
  if (kind === 'last30') return labels?.last30 ?? fallback;
  if (kind === 'thisMonth') return labels?.thisMonth ?? fallback;
  return fallback;
}

function rangeCountLabel(days: number, labels?: DatePickerLabels) {
  if (!days) return labels?.pickRange ?? 'Pick a start and end date';
  if (days === 1) return `1 ${labels?.day ?? 'day'}`;
  return `${days} ${labels?.days ?? 'days'}`;
}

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
  weekdays = WEEKDAYS,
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
  weekdays?: string[];
}) {
  const days = useMemo(() => monthGrid(cursor.getFullYear(), cursor.getMonth()), [cursor]);
  return (
    <>
      <div className="tsui-calendar-week">
        {weekdays.map((day) => (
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
  labels,
}: {
  value?: string;
  values?: string[];
  onChange: (iso: string) => void;
  min?: string;
  max?: string;
  rangeStart?: string;
  rangeEnd?: string;
  legend?: CalendarLegendItem[];
  labels?: DatePickerLabels;
}) {
  const selected = value ? parseIsoDate(value) : new Date();
  const [cursor, setCursor] = useState(() => new Date(selected.getFullYear(), selected.getMonth(), 1));

  return (
    <div className={`tsui-calendar${rangeStart && rangeEnd ? ' is-range' : ''}`}>
      <div className="tsui-calendar-nav">
        <IconButton label={labels?.previousMonth ?? 'Previous month'} icon={<Icon name="chevron-left" />} onClick={() => setCursor((current) => addMonths(current, -1))} />
        <strong>{formatMonthLabel(cursor)}</strong>
        <IconButton label={labels?.nextMonth ?? 'Next month'} icon={<Icon name="chevron-right" />} onClick={() => setCursor((current) => addMonths(current, 1))} />
      </div>
      <MonthDays value={value} values={values} min={min} max={max} rangeStart={rangeStart} rangeEnd={rangeEnd} cursor={cursor} onChange={onChange} weekdays={labels?.weekdays} />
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
  labels,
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
  labels?: DatePickerLabels;
}) {
  const field = useFieldControl();
  const controlId = id ?? field?.id;
  const isInvalid = invalid || field?.invalid;
  const [open, setOpen] = useState(false);
  if (variant === 'field') {
    return <DateField value={value} onChange={onChange} min={min} max={max} disabled={disabled} id={controlId} invalid={isInvalid} />;
  }
  if (variant === 'calendar') {
    return <Calendar value={value} onChange={onChange} min={min} max={max} labels={labels} />;
  }
  return (
    <Popover
      open={open}
      onClose={() => setOpen(false)}
      anchor={
        <TextBox
          id={controlId}
          readOnly
          disabled={disabled}
          invalid={isInvalid}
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
        labels={labels}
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
  labels,
}: {
  values: string[];
  onChange: (values: string[]) => void;
  min?: string;
  max?: string;
  placeholder?: string;
  labels?: DatePickerLabels;
}) {
  const field = useFieldControl();
  const [open, setOpen] = useState(false);
  return (
    <Popover
      open={open}
      onClose={() => setOpen(false)}
      anchor={
        <TextBox
          id={field?.id}
          readOnly
          invalid={field?.invalid}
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
        labels={labels}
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
  labels,
}: {
  date: string;
  time: string;
  onChange: (next: { date: string; time: string }) => void;
  labels?: DatePickerLabels;
}) {
  return (
    <div className="tsui-datetime">
      <DatePicker value={date} onChange={(next) => onChange({ date: next, time })} labels={labels} />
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
  labels,
}: {
  month: Date;
  onMonthChange: (next: Date) => void;
  rangeStart?: string;
  rangeEnd?: string;
  min?: string;
  max?: string;
  onSelect: (iso: string) => void;
  onDayHover: (iso: string | null) => void;
  labels?: DatePickerLabels;
}) {
  const nextMonth = addMonths(month, 1);
  return (
    <div className="tsui-range-months">
      <div className="tsui-calendar is-range">
        <div className="tsui-calendar-nav">
          <IconButton label={labels?.previousMonth ?? 'Previous month'} icon={<Icon name="chevron-left" />} onClick={() => onMonthChange(addMonths(month, -1))} />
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
          weekdays={labels?.weekdays}
        />
      </div>
      <div className="tsui-calendar is-range">
        <div className="tsui-calendar-nav">
          <span className="tsui-calendar-nav-spacer" />
          <strong>{formatMonthLabel(nextMonth)}</strong>
          <IconButton label={labels?.nextMonth ?? 'Next month'} icon={<Icon name="chevron-right" />} onClick={() => onMonthChange(addMonths(month, 1))} />
        </div>
        <MonthDays
          cursor={nextMonth}
          rangeStart={rangeStart}
          rangeEnd={rangeEnd}
          min={min}
          max={max}
          onChange={onSelect}
          onDayHover={onDayHover}
          weekdays={labels?.weekdays}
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
  startFallback = 'Start',
  endFallback = 'End',
  onClick,
}: {
  open: boolean;
  icon: 'calendar' | 'clock';
  startLabel: string;
  endLabel: string;
  placeholder: string;
  startFallback?: string;
  endFallback?: string;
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
          <span>{startLabel || startFallback}</span>
          <span className="tsui-range-trigger-sep">→</span>
          <span>{endLabel || endFallback}</span>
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
  labels,
}: {
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  onChange: (next: { startDate: string; startTime: string; endDate: string; endTime: string }) => void;
  labels?: DatePickerLabels;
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
          placeholder={labels?.dateTimeRangePlaceholder ?? 'Select date and time range'}
          startLabel={formatDisplayDateTime(startDate, startTime)}
          endLabel={formatDisplayDateTime(endDate, endTime)}
          startFallback={labels?.start ?? 'Start'}
          endFallback={labels?.end ?? 'End'}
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
              {presetLabel(preset.kind, preset.label, labels)}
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
            labels={labels}
            onSelect={(iso) => {
              const next = nextDateRange(iso, startDate, endDate, picking);
              onChange({ startDate: next.start, startTime, endDate: next.end, endTime });
              setPicking(next.picking);
            }}
          />
          <div className="tsui-range-times">
            <label>
              {labels?.startTime ?? 'Start time'}
              <TextBox type="time" value={startTime} onChange={(event) => onChange({ startDate, startTime: event.target.value, endDate, endTime })} />
            </label>
            <label>
              {labels?.endTime ?? 'End time'}
              <TextBox type="time" value={endTime} onChange={(event) => onChange({ startDate, startTime, endDate, endTime: event.target.value })} />
            </label>
          </div>
          <div className="tsui-range-footer">
            <span>{rangeCountLabel(days, labels)}</span>
            <Button size="sm" onClick={close}>
              {labels?.done ?? 'Done'}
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
  labels,
}: {
  start: string;
  end: string;
  onChange: (next: { start: string; end: string }) => void;
  min?: string;
  max?: string;
  labels?: DatePickerLabels;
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
          placeholder={labels?.rangePlaceholder ?? 'Select date range'}
          startLabel={formatDisplayDate(start)}
          endLabel={formatDisplayDate(end)}
          startFallback={labels?.start ?? 'Start'}
          endFallback={labels?.end ?? 'End'}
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
              {presetLabel(preset.kind, preset.label, labels)}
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
            labels={labels}
            onSelect={(iso) => {
              const next = nextDateRange(iso, start, end, picking);
              onChange({ start: next.start, end: next.end });
              setPicking(next.picking);
            }}
          />
          <div className="tsui-range-footer">
            <span>{rangeCountLabel(days, labels)}</span>
            <Button size="sm" onClick={close}>
              {labels?.done ?? 'Done'}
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
