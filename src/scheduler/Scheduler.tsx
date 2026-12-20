import { useMemo, useState } from 'react';
import { formatMonthLabel, monthGrid, parseIsoDate, startOfWeek, toIsoDate } from '../date/calendar';
import { Button } from '../components/Button';

export type SchedulerEvent = {
  id: string;
  title: string;
  date: string;
  color?: string;
};

export function Scheduler({
  events,
  view = 'month',
  onEventClick,
}: {
  events: SchedulerEvent[];
  view?: 'month' | 'week';
  onEventClick?: (event: SchedulerEvent) => void;
}) {
  const [cursor, setCursor] = useState(() => new Date());
  const days = useMemo(() => {
    if (view === 'week') {
      const start = startOfWeek(cursor);
      return Array.from({ length: 7 }, (_, index) => {
        const date = new Date(start);
        date.setDate(start.getDate() + index);
        return { iso: toIsoDate(date), inMonth: true, date };
      });
    }
    return monthGrid(cursor.getFullYear(), cursor.getMonth());
  }, [cursor, view]);

  const byDate = useMemo(() => {
    const map = new Map<string, SchedulerEvent[]>();
    for (const event of events) {
      const list = map.get(event.date) ?? [];
      list.push(event);
      map.set(event.date, list);
    }
    return map;
  }, [events]);

  const shift = (amount: number) => {
    const next = new Date(cursor);
    if (view === 'week') next.setDate(next.getDate() + amount * 7);
    else next.setMonth(next.getMonth() + amount);
    setCursor(next);
  };

  return (
    <div className="tsui-scheduler">
      <div className="tsui-calendar-nav">
        <Button size="sm" variant="ghost" onClick={() => shift(-1)}>
          Prev
        </Button>
        <strong>{view === 'week' ? `Week of ${toIsoDate(startOfWeek(cursor))}` : formatMonthLabel(cursor)}</strong>
        <Button size="sm" variant="ghost" onClick={() => shift(1)}>
          Next
        </Button>
      </div>
      <div className={`tsui-scheduler-grid ${view === 'week' ? 'is-week' : ''}`}>
        {days.map((day) => (
          <div key={day.iso} className={`tsui-scheduler-day ${day.inMonth ? '' : 'is-outside'}`}>
            <div className="tsui-scheduler-date">{parseIsoDate(day.iso).getDate()}</div>
            {(byDate.get(day.iso) ?? []).map((event) => (
              <button
                key={event.id}
                type="button"
                className="tsui-scheduler-event"
                style={event.color ? { background: event.color } : undefined}
                onClick={() => onEventClick?.(event)}
              >
                {event.title}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
