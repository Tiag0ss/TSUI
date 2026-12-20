import { DYNAMIC_DATE_OPTIONS, resolveDynamicDateRange, type DynamicDateKind, type DynamicDateRangeValue } from '../lib/dynamicDate';
import { DateRangePicker } from './DatePicker';
import { SearchableSelect } from './SearchableSelect';

export type { DynamicDateKind, DynamicDateRangeValue };

export function DynamicDateRange({
  value,
  onChange,
}: {
  value: DynamicDateRangeValue;
  onChange: (value: DynamicDateRangeValue) => void;
}) {
  return (
    <div className="tsui-dynamic-date">
      <SearchableSelect
        value={value.kind}
        options={DYNAMIC_DATE_OPTIONS.map((item) => ({ value: item.kind, label: item.label }))}
        onChange={(kind) => onChange(resolveDynamicDateRange(kind as DynamicDateKind, value))}
      />
      {value.kind === 'custom' ? (
        <DateRangePicker
          start={value.start}
          end={value.end}
          onChange={(next) => onChange({ kind: 'custom', start: next.start, end: next.end })}
        />
      ) : (
        <p className="tsui-dynamic-date-range">
          {value.start} → {value.end}
        </p>
      )}
    </div>
  );
}
