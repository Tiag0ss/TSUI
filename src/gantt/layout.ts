import { addDaysIso, daysBetween, parseIsoDateOnly, todayIsoLocal } from './dates';

export type GanttScale = 'day' | 'week' | 'month' | 'custom';

export type GanttItem = {
  id: string;
  label: string;
  start: string;
  end: string;
  parentId?: string | null;
  group?: string;
  color?: string;
  subtitle?: string;
  badge?: string;
  expanded?: boolean;
  meta?: Record<string, unknown>;
};

export type GanttDayColumn = {
  iso: string;
  dayOfMonth: number;
  weekdayShort: string;
  monthShort: string;
  year: number;
  monthIndex: number;
  isWeekend: boolean;
  isMonthStart: boolean;
  isToday: boolean;
};

export type GanttMonthGroup = {
  label: string;
  year: number;
  monthIndex: number;
  count: number;
};

export type GanttFlatRow = {
  item: GanttItem;
  level: number;
  hasChildren: boolean;
  expanded: boolean;
};

const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

export const GANTT_LABEL_WIDTH_PX = 192;

export function ganttDayWidthPx(scale: GanttScale | string | undefined, customDays?: number): number {
  if (scale === 'custom') {
    const count = customDays ?? 30;
    if (count <= 21) return 40;
    if (count <= 60) return 32;
    return 20;
  }
  if (scale === 'month') return 20;
  if (scale === 'day') return 40;
  return 32;
}

export function ganttVisibleDays(scale: GanttScale | string | undefined): number {
  if (scale === 'month') return 90;
  if (scale === 'day') return 14;
  if (scale === 'custom') return 30;
  return 30;
}

export function ganttNavStepDays(scale: GanttScale | string | undefined, customDays?: number): number {
  if (scale === 'custom') return Math.max(1, customDays ?? 7);
  if (scale === 'month') return 30;
  if (scale === 'day') return 7;
  return 7;
}

export function normalizeGanttScale(scale: string | undefined, allowed?: GanttScale[]): GanttScale {
  const modes = allowed && allowed.length ? allowed : (['day', 'week', 'month', 'custom'] as GanttScale[]);
  if (scale === 'day' || scale === 'week' || scale === 'month' || scale === 'custom') {
    if (modes.includes(scale)) return scale;
  }
  return modes[0] || 'week';
}

export function ganttCustomDayCount(startIso: string, endIso: string): number {
  const start = parseIsoDateOnly(startIso);
  const end = parseIsoDateOnly(endIso);
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return 1;
  return Math.max(1, Math.round((end - start) / 86400000) + 1);
}

export function clipGanttBar(
  offsetDays: number,
  spanDays: number,
  visibleDays: number
): { leftDays: number; widthDays: number; clippedStart: boolean; clippedEnd: boolean } | null {
  const start = offsetDays;
  const end = offsetDays + spanDays;
  const left = Math.max(0, start);
  const right = Math.min(visibleDays, end);
  if (right <= left) return null;
  return {
    leftDays: left,
    widthDays: right - left,
    clippedStart: start < 0,
    clippedEnd: end > visibleDays,
  };
}

export function resolveGanttRange(
  items: Array<{ start: string; end: string }>,
  scale: GanttScale | string | undefined,
  todayIso = todayIsoLocal()
): { start: string; days: number } {
  const days = ganttVisibleDays(scale);
  let min = Infinity;
  for (const item of items) {
    const start = parseIsoDateOnly(item.start);
    if (!Number.isNaN(start)) min = Math.min(min, start);
  }
  if (!Number.isFinite(min)) {
    const back = scale === 'month' ? 14 : scale === 'day' ? 3 : 7;
    return { start: addDaysIso(todayIso, -back), days };
  }
  const pad = scale === 'month' ? 7 : scale === 'day' ? 2 : 3;
  const startDate = new Date(min - pad * 86400000);
  const start = `${startDate.getUTCFullYear()}-${String(startDate.getUTCMonth() + 1).padStart(2, '0')}-${String(startDate.getUTCDate()).padStart(2, '0')}`;
  return { start, days };
}

export function shiftGanttRange(startIso: string, days: number, deltaDays: number): { start: string; days: number } {
  return { start: addDaysIso(startIso, deltaDays), days };
}

export function buildGanttDayColumns(
  startIso: string,
  dayCount: number,
  todayIso = todayIsoLocal()
): GanttDayColumn[] {
  const days = Math.max(0, Math.floor(dayCount));
  const out: GanttDayColumn[] = [];
  for (let i = 0; i < days; i++) {
    const iso = addDaysIso(startIso, i);
    const ms = parseIsoDateOnly(iso);
    if (Number.isNaN(ms)) continue;
    const date = new Date(ms);
    const weekday = date.getUTCDay();
    const monthIndex = date.getUTCMonth();
    const dayOfMonth = date.getUTCDate();
    out.push({
      iso,
      dayOfMonth,
      weekdayShort: WEEKDAY_SHORT[weekday],
      monthShort: MONTH_SHORT[monthIndex],
      year: date.getUTCFullYear(),
      monthIndex,
      isWeekend: weekday === 0 || weekday === 6,
      isMonthStart: dayOfMonth === 1,
      isToday: iso === todayIso,
    });
  }
  return out;
}

export function groupGanttMonths(columns: GanttDayColumn[]): GanttMonthGroup[] {
  const groups: GanttMonthGroup[] = [];
  for (const col of columns) {
    const last = groups[groups.length - 1];
    if (last && last.year === col.year && last.monthIndex === col.monthIndex) last.count += 1;
    else {
      groups.push({
        label: `${MONTH_SHORT[col.monthIndex]} ${col.year}`,
        year: col.year,
        monthIndex: col.monthIndex,
        count: 1,
      });
    }
  }
  return groups;
}

export function ganttBarOffset(
  rangeStartIso: string,
  itemStartIso: string,
  itemEndIso: string
): { offsetDays: number; spanDays: number } {
  const rangeStart = parseIsoDateOnly(rangeStartIso);
  const itemStart = parseIsoDateOnly(itemStartIso);
  const itemEnd = parseIsoDateOnly(itemEndIso);
  const offsetDays =
    Number.isNaN(rangeStart) || Number.isNaN(itemStart) ? 0 : Math.round((itemStart - rangeStart) / 86400000);
  const spanDays =
    Number.isNaN(itemStart) || Number.isNaN(itemEnd)
      ? 1
      : Math.max(1, Math.round((itemEnd - itemStart) / 86400000) + 1);
  return { offsetDays, spanDays };
}

export function groupGanttItems(items: GanttItem[]): Array<{ group: string | null; items: GanttItem[] }> {
  const order: string[] = [];
  const map = new Map<string, GanttItem[]>();
  const ungrouped: GanttItem[] = [];
  for (const item of items) {
    const group = item.group != null && String(item.group).trim() ? String(item.group) : '';
    if (!group) {
      ungrouped.push(item);
      continue;
    }
    if (!map.has(group)) {
      map.set(group, []);
      order.push(group);
    }
    map.get(group)!.push(item);
  }
  const rows: Array<{ group: string | null; items: GanttItem[] }> = order.map((group) => ({
    group,
    items: map.get(group) || [],
  }));
  if (ungrouped.length) rows.push({ group: null, items: ungrouped });
  return rows;
}

export function initialExpandedIds(items: GanttItem[]): Set<string> {
  const childCounts = new Map<string, number>();
  for (const item of items) {
    const parent = item.parentId != null && String(item.parentId) ? String(item.parentId) : '';
    if (!parent) continue;
    childCounts.set(parent, (childCounts.get(parent) || 0) + 1);
  }
  const open = new Set<string>();
  for (const item of items) {
    if (!childCounts.has(item.id)) continue;
    if (item.expanded === false) continue;
    open.add(item.id);
  }
  return open;
}

export function flattenGanttTree(items: GanttItem[], expandedIds: Set<string>): GanttFlatRow[] {
  const byParent = new Map<string | null, GanttItem[]>();
  const ids = new Set(items.map((item) => item.id));
  for (const item of items) {
    const raw = item.parentId != null && String(item.parentId) ? String(item.parentId) : null;
    const parent = raw && ids.has(raw) ? raw : null;
    const list = byParent.get(parent) || [];
    list.push(item);
    byParent.set(parent, list);
  }
  const out: GanttFlatRow[] = [];
  const visiting = new Set<string>();

  const walk = (parent: string | null, level: number) => {
    const kids = byParent.get(parent) || [];
    for (const item of kids) {
      if (visiting.has(item.id)) continue;
      visiting.add(item.id);
      const children = byParent.get(item.id) || [];
      const hasChildren = children.length > 0;
      const expanded = hasChildren && expandedIds.has(item.id);
      out.push({ item, level, hasChildren, expanded });
      if (expanded) walk(item.id, level + 1);
      visiting.delete(item.id);
    }
  };

  walk(null, 0);
  return out;
}

export function formatGanttRangeLabel(startIso: string, days: number): string {
  const endIso = addDaysIso(startIso, Math.max(0, days - 1));
  return `${startIso} → ${endIso}`;
}

export { addDaysIso, daysBetween, parseIsoDateOnly, todayIsoLocal };
