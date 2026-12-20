import { useEffect, useMemo, useState } from 'react';
import { Button } from '../components/Button';
import { addDaysIso, daysBetween, parseIsoDateOnly, resizeGanttItem, todayIsoLocal } from './dates';
import {
  GANTT_LABEL_WIDTH_PX,
  buildGanttDayColumns,
  clipGanttBar,
  flattenGanttTree,
  formatGanttRangeLabel,
  ganttBarOffset,
  ganttCustomDayCount,
  ganttDayWidthPx,
  ganttNavStepDays,
  ganttVisibleDays,
  groupGanttItems,
  groupGanttMonths,
  initialExpandedIds,
  normalizeGanttScale,
  resolveGanttRange,
  shiftGanttRange,
  type GanttItem,
  type GanttScale,
} from './layout';

export type GanttChartLabels = {
  today?: string;
  previous?: string;
  next?: string;
  month?: string;
  item?: string;
  empty?: string;
  maximize?: string;
  restore?: string;
};

export type GanttChartProps = {
  items: GanttItem[];
  scale?: GanttScale;
  scales?: GanttScale[];
  rangeStart?: string;
  rangeEnd?: string;
  editable?: boolean;
  showToolbar?: boolean;
  onItemsChange?: (items: GanttItem[]) => void;
  onItemClick?: (item: GanttItem) => void;
  onItemMove?: (item: GanttItem, items: GanttItem[]) => void;
  onItemResize?: (item: GanttItem, edge: 'start' | 'end', items: GanttItem[]) => void;
  labels?: GanttChartLabels;
};

const SCALE_LABEL: Record<GanttScale, string> = {
  day: 'Day',
  week: 'Week',
  month: 'Month',
  custom: 'Custom dates',
};

export function GanttChart({
  items: itemsProp,
  scale: scaleProp = 'week',
  scales = ['day', 'week', 'month', 'custom'],
  rangeStart: rangeStartProp,
  rangeEnd: rangeEndProp,
  editable = false,
  showToolbar = true,
  onItemsChange,
  onItemClick,
  onItemMove,
  onItemResize,
  labels,
}: GanttChartProps) {
  const todayIso = todayIsoLocal();
  const [items, setItems] = useState(itemsProp);
  const [scale, setScale] = useState<GanttScale>(() => normalizeGanttScale(scaleProp, scales));
  const [expandedIds, setExpandedIds] = useState(() => initialExpandedIds(itemsProp));
  const [maximized, setMaximized] = useState(false);
  const seeded = useMemo(() => {
    if (scale === 'custom' && rangeStartProp && rangeEndProp) {
      return {
        start: rangeStartProp,
        end: rangeEndProp,
        days: ganttCustomDayCount(rangeStartProp, rangeEndProp),
      };
    }
    const range = resolveGanttRange(itemsProp, scale === 'custom' ? 'week' : scale, todayIso);
    const start = rangeStartProp || range.start;
    return { start, end: addDaysIso(start, range.days - 1), days: range.days };
    // seed once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [rangeStart, setRangeStart] = useState(seeded.start);
  const [customFrom, setCustomFrom] = useState(seeded.start);
  const [customTo, setCustomTo] = useState(seeded.end);
  const [drag, setDrag] = useState<null | {
    id: string;
    mode: 'move' | 'resize-start' | 'resize-end';
    originX: number;
    start: string;
    end: string;
  }>(null);

  useEffect(() => {
    setItems(itemsProp);
    setExpandedIds(initialExpandedIds(itemsProp));
  }, [itemsProp]);

  useEffect(() => {
    setScale(normalizeGanttScale(scaleProp, scales));
  }, [scaleProp, scales]);

  const visibleDays = scale === 'custom' ? ganttCustomDayCount(customFrom, customTo) : ganttVisibleDays(scale);
  const effectiveStart = scale === 'custom' ? customFrom : rangeStart;
  const dayWidth = ganttDayWidthPx(scale, visibleDays);
  const columns = useMemo(
    () => buildGanttDayColumns(effectiveStart, visibleDays, todayIso),
    [effectiveStart, visibleDays, todayIso]
  );
  const monthGroups = useMemo(() => groupGanttMonths(columns), [columns]);
  const hasParentLinks = items.some((item) => item.parentId != null && String(item.parentId));
  const flatRows = hasParentLinks ? flattenGanttTree(items, expandedIds) : null;
  const grouped = hasParentLinks ? null : groupGanttItems(items);
  const timelineWidth = columns.length * dayWidth;
  const totalWidth = GANTT_LABEL_WIDTH_PX + timelineWidth;
  const rangeLabel = formatGanttRangeLabel(effectiveStart, visibleDays);
  const dense = scale === 'month' || (scale === 'custom' && visibleDays > 60);

  const commitItems = (next: GanttItem[]) => {
    setItems(next);
    onItemsChange?.(next);
  };

  const changeScale = (next: GanttScale) => {
    if (next === scale) return;
    if (next === 'custom') {
      const days = ganttVisibleDays(scale === 'custom' ? 'week' : scale);
      setCustomFrom(rangeStart);
      setCustomTo(addDaysIso(rangeStart, days - 1));
    }
    setScale(next);
  };

  const applyCustomDates = (from: string, to: string) => {
    let start = from;
    let end = to;
    if (parseIsoDateOnly(end) < parseIsoDateOnly(start)) end = start;
    setCustomFrom(start);
    setCustomTo(end);
    setRangeStart(start);
  };

  const navigate = (dir: -1 | 1) => {
    const step = ganttNavStepDays(scale, visibleDays) * dir;
    if (scale === 'custom') {
      applyCustomDates(addDaysIso(customFrom, step), addDaysIso(customTo, step));
      return;
    }
    setRangeStart(shiftGanttRange(rangeStart, visibleDays, step).start);
  };

  const goToday = () => {
    if (scale === 'custom') {
      const start = addDaysIso(todayIso, -Math.min(3, Math.floor(visibleDays / 4)));
      applyCustomDates(start, addDaysIso(start, visibleDays - 1));
      return;
    }
    const back = scale === 'month' ? 14 : scale === 'day' ? 3 : 7;
    setRangeStart(addDaysIso(todayIso, -back));
  };

  const onPointerMove = (clientX: number) => {
    if (!drag || !editable) return;
    const deltaDays = Math.round((clientX - drag.originX) / dayWidth);
    if (drag.mode === 'move') {
      const length = daysBetween(drag.start, drag.end);
      const start = addDaysIso(drag.start, deltaDays);
      const end = addDaysIso(start, length);
      setItems((prev) => resizeGanttItem(prev, drag.id, start, end));
    } else if (drag.mode === 'resize-end') {
      const end = addDaysIso(drag.end, deltaDays);
      if (parseIsoDateOnly(end) >= parseIsoDateOnly(drag.start)) {
        setItems((prev) => resizeGanttItem(prev, drag.id, drag.start, end));
      }
    } else {
      const start = addDaysIso(drag.start, deltaDays);
      if (parseIsoDateOnly(drag.end) >= parseIsoDateOnly(start)) {
        setItems((prev) => resizeGanttItem(prev, drag.id, start, drag.end));
      }
    }
  };

  const endDrag = () => {
    if (!drag) return;
    const item = items.find((entry) => entry.id === drag.id);
    if (item) {
      onItemsChange?.(items);
      if (drag.mode === 'move') onItemMove?.(item, items);
      else onItemResize?.(item, drag.mode === 'resize-start' ? 'start' : 'end', items);
    }
    setDrag(null);
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const renderBar = (item: GanttItem, level: number) => {
    const { offsetDays, spanDays } = ganttBarOffset(effectiveStart, item.start, item.end);
    const clipped = clipGanttBar(offsetDays, spanDays, visibleDays);
    if (!clipped) return null;
    const barWidthPx = Math.max(4, clipped.widthDays * dayWidth);
    return (
      <div
        className="tsui-gantt-bar"
        style={{
          left: clipped.leftDays * dayWidth,
          width: barWidthPx,
          background: item.color || 'var(--tsui-accent)',
          opacity: level > 0 ? 0.75 : 0.95,
        }}
        title={`${item.label}: ${item.start} → ${item.end}`}
        onClick={() => onItemClick?.(item)}
        onPointerDown={(event) => {
          if (!editable) return;
          if ((event.target as HTMLElement).dataset.resize) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          setDrag({ id: item.id, mode: 'move', originX: event.clientX, start: item.start, end: item.end });
        }}
      >
        {editable && !clipped.clippedStart ? (
          <div
            className="tsui-gantt-handle tsui-gantt-handle-start"
            data-resize="start"
            onPointerDown={(event) => {
              event.stopPropagation();
              event.currentTarget.setPointerCapture(event.pointerId);
              setDrag({
                id: item.id,
                mode: 'resize-start',
                originX: event.clientX,
                start: item.start,
                end: item.end,
              });
            }}
          />
        ) : null}
        <span style={{ padding: '0 0.4rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {item.label}
        </span>
        {editable && !clipped.clippedEnd ? (
          <div
            className="tsui-gantt-handle tsui-gantt-handle-end"
            data-resize="end"
            onPointerDown={(event) => {
              event.stopPropagation();
              event.currentTarget.setPointerCapture(event.pointerId);
              setDrag({
                id: item.id,
                mode: 'resize-end',
                originX: event.clientX,
                start: item.start,
                end: item.end,
              });
            }}
          />
        ) : null}
      </div>
    );
  };

  const renderRow = (item: GanttItem, level: number, hasChildren: boolean, expanded: boolean) => (
    <div key={item.id} className="tsui-gantt-row">
      <div className="tsui-gantt-label" style={{ paddingLeft: 8 + level * 12 }}>
        {hasChildren ? (
          <button
            type="button"
            className="tsui-icon-btn"
            style={{ width: '1.3rem', height: '1.3rem' }}
            aria-label={expanded ? 'Collapse' : 'Expand'}
            onClick={() => toggleExpand(item.id)}
          >
            {expanded ? '▾' : '▸'}
          </button>
        ) : (
          <span style={{ width: '1.3rem' }} />
        )}
        <div style={{ minWidth: 0 }}>
          <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.label}</div>
          <div className="tsui-hint">{item.subtitle || `${item.start} → ${item.end}`}</div>
        </div>
      </div>
      <div className="tsui-gantt-days" style={{ width: timelineWidth, minWidth: timelineWidth }}>
        {columns.map((col) => (
          <div
            key={col.iso}
            className={`tsui-gantt-day${col.isWeekend ? ' is-weekend' : ''}${col.isToday ? ' is-today' : ''}`}
            style={{ width: dayWidth }}
          />
        ))}
        {renderBar(item, level)}
      </div>
    </div>
  );

  return (
    <div
      className="tsui-gantt"
      style={maximized ? { position: 'fixed', inset: 0, zIndex: 80 } : undefined}
      onPointerMove={(event) => onPointerMove(event.clientX)}
      onPointerUp={endDrag}
    >
      {showToolbar ? (
        <div className="tsui-gantt-toolbar">
          <Button variant="secondary" size="sm" onClick={() => navigate(-1)} aria-label={labels?.previous ?? 'Previous period'}>
            ‹
          </Button>
          <Button variant="secondary" size="sm" onClick={goToday}>
            {labels?.today ?? 'Today'}
          </Button>
          <Button variant="secondary" size="sm" onClick={() => navigate(1)} aria-label={labels?.next ?? 'Next period'}>
            ›
          </Button>
          <span className="tsui-hint">{rangeLabel}</span>
          <select
            className="tsui-select"
            style={{ width: 'auto' }}
            value={scale}
            aria-label="Gantt view mode"
            onChange={(event) => changeScale(event.target.value as GanttScale)}
          >
            {scales.map((mode) => (
              <option key={mode} value={mode}>
                {SCALE_LABEL[mode]}
              </option>
            ))}
          </select>
          {scale === 'custom' ? (
            <>
              <input
                className="tsui-input"
                style={{ width: 'auto' }}
                type="date"
                value={customFrom}
                max={customTo}
                onChange={(event) => applyCustomDates(event.target.value, customTo)}
                aria-label="Range start"
              />
              <span>→</span>
              <input
                className="tsui-input"
                style={{ width: 'auto' }}
                type="date"
                value={customTo}
                min={customFrom}
                onChange={(event) => applyCustomDates(customFrom, event.target.value)}
                aria-label="Range end"
              />
            </>
          ) : null}
          <Button variant="ghost" size="sm" onClick={() => setMaximized((value) => !value)}>
            {maximized ? labels?.restore ?? 'Restore' : labels?.maximize ?? 'Maximize'}
          </Button>
        </div>
      ) : null}

      <div className="tsui-gantt-scroll">
        <div style={{ width: totalWidth, minWidth: totalWidth }}>
          <div className="tsui-gantt-row" style={{ position: 'sticky', top: 0, zIndex: 3, background: 'var(--tsui-surface)' }}>
            <div className="tsui-gantt-label">{labels?.month ?? 'Month'}</div>
            <div className="tsui-gantt-days" style={{ width: timelineWidth }}>
              {monthGroups.map((group) => (
                <div
                  key={`${group.year}-${group.monthIndex}`}
                  className="tsui-gantt-day"
                  style={{ width: group.count * dayWidth, fontWeight: 650, color: 'var(--tsui-text)' }}
                >
                  {group.label}
                </div>
              ))}
            </div>
          </div>
          <div className="tsui-gantt-row" style={{ position: 'sticky', top: '2.4rem', zIndex: 3, background: 'var(--tsui-surface-2)' }}>
            <div className="tsui-gantt-label">{labels?.item ?? 'Item'}</div>
            <div className="tsui-gantt-days" style={{ width: timelineWidth }}>
              {columns.map((col) => (
                <div
                  key={col.iso}
                  className={`tsui-gantt-day${col.isWeekend ? ' is-weekend' : ''}${col.isToday ? ' is-today' : ''}`}
                  style={{ width: dayWidth, padding: '0.15rem 0' }}
                >
                  <div>{dense ? col.dayOfMonth : col.weekdayShort}</div>
                  <div>{dense ? col.monthIndex + 1 : `${col.dayOfMonth}/${col.monthIndex + 1}`}</div>
                </div>
              ))}
            </div>
          </div>

          {items.length === 0 ? <p className="tsui-hint" style={{ padding: '1rem' }}>{labels?.empty ?? 'No gantt items'}</p> : null}

          {flatRows?.map((row) => renderRow(row.item, row.level, row.hasChildren, row.expanded))}

          {grouped?.map((section) => (
            <div key={section.group || '__ungrouped'}>
              {section.group ? (
                <div className="tsui-gantt-row">
                  <div className="tsui-gantt-label">
                    <strong>{section.group}</strong>
                  </div>
                  <div className="tsui-gantt-days" style={{ width: timelineWidth }}>
                    {columns.map((col) => (
                      <div
                        key={col.iso}
                        className={`tsui-gantt-day${col.isWeekend ? ' is-weekend' : ''}`}
                        style={{ width: dayWidth }}
                      />
                    ))}
                  </div>
                </div>
              ) : null}
              {section.items.map((item) => renderRow(item, 0, false, false))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
