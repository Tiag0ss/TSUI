import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Portal } from './Portal';

export function Spinner({ label = 'Loading' }: { label?: string }) {
  return <span className="tsui-spinner" role="status" aria-label={label} />;
}

export function Banner({
  tone = 'info',
  children,
}: {
  tone?: 'info' | 'success' | 'warn' | 'error';
  children: ReactNode;
}) {
  return <div className={`tsui-banner tsui-banner-${tone}`}>{children}</div>;
}

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export function Tooltip({
  label,
  children,
  placement = 'top',
  delay = 200,
}: {
  label: string;
  children: ReactNode;
  placement?: TooltipPlacement;
  delay?: number;
}) {
  const id = useId();
  const anchorRef = useRef<HTMLSpanElement>(null);
  const timerRef = useRef<number | null>(null);
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });

  const update = useCallback(() => {
    const rect = anchorRef.current?.getBoundingClientRect();
    if (!rect) return;
    const gap = 8;
    if (placement === 'bottom') setCoords({ top: rect.bottom + gap, left: rect.left + rect.width / 2 });
    else if (placement === 'left') setCoords({ top: rect.top + rect.height / 2, left: rect.left - gap });
    else if (placement === 'right') setCoords({ top: rect.top + rect.height / 2, left: rect.right + gap });
    else setCoords({ top: rect.top - gap, left: rect.left + rect.width / 2 });
  }, [placement]);

  const show = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      update();
      setOpen(true);
    }, delay);
  };

  const hide = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onScroll = () => update();
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
    };
  }, [open, update]);

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, []);

  return (
    <span
      className="tsui-tooltip"
      ref={anchorRef}
      aria-describedby={open ? id : undefined}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      {open ? (
        <Portal>
          <span
            id={id}
            role="tooltip"
            className={`tsui-tooltip-bubble is-portal is-${placement}`}
            style={{ top: coords.top, left: coords.left }}
          >
            {label}
          </span>
        </Portal>
      ) : null}
    </span>
  );
}
