import { useEffect, useRef, type ReactNode } from 'react';

export function ClickAwayListener({
  children,
  onClickAway,
}: {
  children: ReactNode;
  onClickAway: (event: MouseEvent | TouchEvent) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointer = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (target && ref.current && !ref.current.contains(target)) onClickAway(event);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('touchstart', onPointer);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('touchstart', onPointer);
    };
  }, [onClickAway]);

  return (
    <div ref={ref} className="tsui-click-away">
      {children}
    </div>
  );
}
