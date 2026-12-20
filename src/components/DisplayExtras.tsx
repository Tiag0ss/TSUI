import { Children, useEffect, useState, type ReactNode } from 'react';
import { Avatar } from './Avatar';
import { Icon } from './Icon';
import { IconButton } from './IconButton';

export function AvatarGroup({
  items,
  max = 4,
  size = 'md',
}: {
  items: Array<{ name: string; src?: string }>;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
}) {
  const visible = items.slice(0, max);
  const extra = items.length - visible.length;
  return (
    <div className="tsui-avatar-group">
      {visible.map((item) => (
        <Avatar key={item.name} name={item.name} src={item.src} size={size} />
      ))}
      {extra > 0 ? <span className={`tsui-avatar tsui-avatar-${size} tsui-avatar-more`}>+{extra}</span> : null}
    </div>
  );
}

export type CalendarLegendItem = {
  id: string;
  label: string;
  color: string;
};

export function CalendarLegend({ items }: { items: CalendarLegendItem[] }) {
  return (
    <ul className="tsui-calendar-legend">
      {items.map((item) => (
        <li key={item.id}>
          <span style={{ background: item.color }} />
          {item.label}
        </li>
      ))}
    </ul>
  );
}

export function ExpandableText({
  children,
  maxChars = 140,
  moreLabel = 'Show more',
  lessLabel = 'Show less',
}: {
  children: string;
  maxChars?: number;
  moreLabel?: string;
  lessLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const overflow = children.length > maxChars;
  const text = !overflow || open ? children : `${children.slice(0, maxChars).trimEnd()}…`;
  return (
    <p className="tsui-expandable-text">
      {text}{' '}
      {overflow ? (
        <button type="button" onClick={() => setOpen((value) => !value)}>
          {open ? lessLabel : moreLabel}
        </button>
      ) : null}
    </p>
  );
}

export function Carousel({
  children,
  autoPlayMs,
}: {
  children: ReactNode;
  autoPlayMs?: number;
}) {
  const slides = Children.toArray(children);
  const [index, setIndex] = useState(0);
  const count = slides.length;

  useEffect(() => {
    if (!autoPlayMs || count < 2) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % count), autoPlayMs);
    return () => window.clearInterval(timer);
  }, [autoPlayMs, count]);

  if (count === 0) return null;
  const go = (next: number) => setIndex((next + count) % count);

  return (
    <div className="tsui-carousel">
      <div className="tsui-carousel-stage">{slides[index]}</div>
      <div className="tsui-carousel-controls">
        <IconButton label="Previous slide" icon={<Icon name="chevron-left" />} onClick={() => go(index - 1)} />
        <div className="tsui-carousel-dots">
          {slides.map((_, slideIndex) => (
            <button
              key={slideIndex}
              type="button"
              className={slideIndex === index ? 'is-active' : ''}
              aria-label={`Slide ${slideIndex + 1}`}
              onClick={() => setIndex(slideIndex)}
            />
          ))}
        </div>
        <IconButton label="Next slide" icon={<Icon name="chevron-right" />} onClick={() => go(index + 1)} />
      </div>
    </div>
  );
}

export type MediaGalleryItem = {
  id: string;
  src: string;
  alt: string;
  title?: string;
};

export function MediaGallery({ items }: { items: MediaGalleryItem[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];
  if (!current) return null;
  return (
    <div className="tsui-media-gallery">
      <figure className="tsui-media-gallery-main">
        <img src={current.src} alt={current.alt} />
        {current.title ? <figcaption>{current.title}</figcaption> : null}
      </figure>
      <div className="tsui-media-gallery-thumbs">
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={index === active ? 'is-active' : ''}
            onClick={() => setActive(index)}
          >
            <img src={item.src} alt={item.alt} />
          </button>
        ))}
      </div>
    </div>
  );
}

export function ObjectStatus({
  children,
  state = 'none',
  inverted = false,
  icon,
}: {
  children: ReactNode;
  state?: 'none' | 'success' | 'warning' | 'error' | 'info';
  inverted?: boolean;
  icon?: ReactNode;
}) {
  return (
    <span className={`tsui-object-status is-${state}${inverted ? ' is-inverted' : ''}`}>
      {icon ?? <span className="tsui-object-status-dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
