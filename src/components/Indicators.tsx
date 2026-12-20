import type { ReactNode } from 'react';

export function AnalyticalCardHeader({
  title,
  subtitle,
  value,
  scale,
  trend,
  state = 'none',
}: {
  title: string;
  subtitle?: string;
  value: string;
  scale?: string;
  trend?: 'up' | 'down' | 'none';
  state?: 'none' | 'success' | 'warning' | 'error';
}) {
  return (
    <div className={`tsui-analytical-header is-${state}`}>
      <div>
        <strong>{title}</strong>
        {subtitle ? <span>{subtitle}</span> : null}
      </div>
      <div className="tsui-analytical-value">
        <span>{value}</span>
        {scale ? <small>{scale}</small> : null}
        {trend && trend !== 'none' ? <em className={`is-${trend}`}>{trend === 'up' ? '▲' : '▼'}</em> : null}
      </div>
    </div>
  );
}

export function NumericSideIndicator({
  title,
  number,
  unit,
  state = 'none',
}: {
  title: string;
  number: string | number;
  unit?: string;
  state?: 'none' | 'success' | 'warning' | 'error';
}) {
  return (
    <div className={`tsui-numeric-side is-${state}`}>
      <span>{title}</span>
      <strong>
        {number}
        {unit ? <small>{unit}</small> : null}
      </strong>
    </div>
  );
}

export function HeroBanner({
  title,
  subtitle,
  image,
  actions,
}: {
  title: string;
  subtitle?: string;
  image?: string;
  actions?: ReactNode;
}) {
  return (
    <section className="tsui-hero" style={image ? { backgroundImage: `url(${image})` } : undefined}>
      <div className="tsui-hero-copy">
        <h2>{title}</h2>
        {subtitle ? <p>{subtitle}</p> : null}
        {actions ? <div className="tsui-hero-actions">{actions}</div> : null}
      </div>
    </section>
  );
}
