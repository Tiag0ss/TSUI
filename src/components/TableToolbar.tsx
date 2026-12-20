import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Button } from './Button';
import { Checkbox } from './Checkbox';
import { CheckboxGroup } from './CheckboxGroup';
import { Icon } from './Icon';
import { IconButton } from './IconButton';
import { Popover } from './Popover';
import { ToggleButton, ToggleButtonGroup } from './ToggleButton';

export type TableDensity = 'compact' | 'comfy';

export type TableLabels = {
  columns?: string;
  comfy?: string;
  compact?: string;
  chooseColumns?: string;
  pin?: string;
  pinnedLeft?: string;
  pinnedRight?: string;
  moveUp?: string;
  moveDown?: string;
  selectAll?: string;
  selectRow?: string;
  collapse?: string;
  expand?: string;
  resizeColumn?: string;
  search?: string;
  export?: string;
  rows?: string;
  groupAsc?: string;
  groupDesc?: string;
  empty?: string;
  previous?: string;
  next?: string;
  pagination?: string;
};

export type TableColumnOption = {
  id: string;
  header: ReactNode;
  hideable?: boolean;
  pin?: 'left' | 'right' | '';
};

export function TableDensityToggle({
  density,
  onChange,
  labels,
}: {
  density: TableDensity;
  onChange: (density: TableDensity) => void;
  labels?: TableLabels;
}) {
  return (
    <ToggleButtonGroup
      value={density}
      onChange={(value) => {
        if (value === 'compact' || value === 'comfy') onChange(value);
      }}
    >
      <ToggleButton value="comfy">{labels?.comfy ?? 'Comfy'}</ToggleButton>
      <ToggleButton value="compact">{labels?.compact ?? 'Compact'}</ToggleButton>
    </ToggleButtonGroup>
  );
}

export function TableColumnPicker({
  columns,
  hiddenColumnIds,
  onToggle,
  onPin,
  onMove,
  labels,
}: {
  columns: TableColumnOption[];
  hiddenColumnIds: string[];
  onToggle: (columnId: string, hide: boolean) => void;
  onPin?: (columnId: string) => void;
  onMove?: (columnId: string, delta: number) => void;
  labels?: TableLabels;
}) {
  const visibleCount = columns.filter((column) => !hiddenColumnIds.includes(column.id)).length;

  return (
    <Popover
      anchor={
        <Button size="sm" variant="ghost">
          {labels?.columns ?? 'Columns'}
        </Button>
      }
    >
      <div className="tsui-table-columns">
        <p className="tsui-hint">{labels?.chooseColumns ?? 'Choose which columns to show'}</p>
        <CheckboxGroup>
          {columns.map((column, index) => {
            const visible = !hiddenColumnIds.includes(column.id);
            const locked = column.hideable === false || (visible && visibleCount <= 1);
            const pin = column.pin ?? '';
            const pinLabel =
              pin === 'left'
                ? (labels?.pinnedLeft ?? 'Pinned left')
                : pin === 'right'
                  ? (labels?.pinnedRight ?? 'Pinned right')
                  : (labels?.pin ?? 'Pin');
            return (
              <div key={column.id} className="tsui-table-column-option">
                <Checkbox
                  label={typeof column.header === 'string' ? column.header : column.id}
                  checked={visible}
                  disabled={locked}
                  onChange={(event) => onToggle(column.id, !event.target.checked)}
                />
                {onPin || onMove ? (
                  <div className="tsui-table-column-actions">
                    {onPin ? (
                      <IconButton
                        className={cx('tsui-table-column-pin', pin && 'is-pinned', pin === 'right' && 'is-pin-right')}
                        label={pinLabel}
                        aria-pressed={Boolean(pin)}
                        icon={<Icon name={pin ? 'pin' : 'pin-off'} size={14} />}
                        onClick={() => onPin(column.id)}
                      />
                    ) : null}
                    {onMove ? (
                      <>
                        <IconButton
                          label={labels?.moveUp ?? 'Move up'}
                          icon={<Icon name="arrow-up" size={14} />}
                          disabled={index === 0}
                          onClick={() => onMove(column.id, -1)}
                        />
                        <IconButton
                          label={labels?.moveDown ?? 'Move down'}
                          icon={<Icon name="arrow-down" size={14} />}
                          disabled={index === columns.length - 1}
                          onClick={() => onMove(column.id, 1)}
                        />
                      </>
                    ) : null}
                  </div>
                ) : null}
              </div>
            );
          })}
        </CheckboxGroup>
      </div>
    </Popover>
  );
}
