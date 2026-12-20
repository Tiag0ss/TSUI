import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { cx } from '../lib/cx';

export function ToggleButton({
  value,
  selected = false,
  disabled = false,
  onClick,
  children,
}: {
  value: string;
  selected?: boolean;
  disabled?: boolean;
  onClick?: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={cx('tsui-toggle', selected && 'is-selected')}
      aria-pressed={selected}
      disabled={disabled}
      onClick={() => onClick?.(value)}
    >
      {children}
    </button>
  );
}

type ToggleChildProps = {
  value: string;
  selected?: boolean;
  onClick?: (value: string) => void;
};

export function ToggleButtonGroup({
  value,
  onChange,
  exclusive = true,
  children,
}: {
  value: string | string[];
  onChange: (value: string | string[]) => void;
  exclusive?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="tsui-toggle-group" role="group">
      {Children.map(children, (child) => {
        if (!isValidElement<ToggleChildProps>(child)) return child;
        const selected = exclusive
          ? value === child.props.value
          : Array.isArray(value) && value.includes(child.props.value);
        return cloneElement(child as ReactElement<ToggleChildProps>, {
          selected,
          onClick: (next: string) => {
            if (exclusive) onChange(next);
            else {
              const current = Array.isArray(value) ? value : [];
              onChange(current.includes(next) ? current.filter((item) => item !== next) : [...current, next]);
            }
          },
        });
      })}
    </div>
  );
}
