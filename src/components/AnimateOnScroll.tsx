import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '../lib/cx';

function scrollParent(node: HTMLElement): Element | null {
  let parent = node.parentElement;
  while (parent) {
    const overflow = getComputedStyle(parent).overflowY;
    if (overflow === 'auto' || overflow === 'scroll') return parent;
    parent = parent.parentElement;
  }
  return null;
}

export function AnimateOnScroll({
  children,
  animation = 'rise',
  once = true,
}: {
  children: ReactNode;
  animation?: 'fade' | 'rise';
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        const shown = Boolean(entry?.isIntersecting);
        if (shown) {
          setVisible(true);
          if (once) observer.disconnect();
          return;
        }
        if (!once) setVisible(false);
      },
      { threshold: 0.15, root: scrollParent(node), rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  return (
    <div ref={ref} className={cx('tsui-animate', `is-${animation}`, visible && 'is-visible')}>
      {children}
    </div>
  );
}
