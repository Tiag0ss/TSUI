import { createPortal } from 'react-dom';
import type { ReactNode } from 'react';

export function Portal({
  children,
  container,
}: {
  children: ReactNode;
  container?: Element | DocumentFragment | null;
}) {
  if (typeof document === 'undefined') return null;
  return createPortal(children, container ?? document.body);
}
