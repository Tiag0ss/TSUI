import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

export function Chip({
  label,
  selected = false,
  disabled = false,
  onClick,
  onDelete,
  deleteLabel = 'Remove',
  avatar,
  className,
  ...rest
}: HTMLAttributes<HTMLSpanElement> & {
  label: ReactNode;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  onDelete?: () => void;
  deleteLabel?: string;
  avatar?: ReactNode;
}) {
  const clickable = Boolean(onClick) && !disabled;
  return (
    <span
      className={cx('tsui-chip', selected && 'is-selected', disabled && 'is-disabled', clickable && 'is-clickable', className)}
      {...rest}
    >
      {avatar ? <span className="tsui-chip-avatar">{avatar}</span> : null}
      {clickable ? (
        <button type="button" className="tsui-chip-label" onClick={onClick} disabled={disabled}>
          {label}
        </button>
      ) : (
        <span className="tsui-chip-label">{label}</span>
      )}
      {onDelete ? (
        <button
          type="button"
          className="tsui-chip-delete"
          aria-label={deleteLabel}
          disabled={disabled}
          onClick={(event) => {
            event.stopPropagation();
            onDelete();
          }}
        >
          ×
        </button>
      ) : null}
    </span>
  );
}
