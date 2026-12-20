import type { ReactNode } from 'react';
import { Card } from './Card';

export function AuthShell({
  title,
  description,
  brand = 'TSUI',
  logoUrl,
  footer,
  children,
}: {
  title: string;
  description?: string;
  brand?: string;
  logoUrl?: string;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="tsui-auth">
      <div className="tsui-auth-card">
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          {logoUrl ? <img src={logoUrl} alt={brand} style={{ height: 40 }} /> : <strong>{brand}</strong>}
        </div>
        <Card>
          <h1 className="tsui-modal-title">{title}</h1>
          {description ? <p className="tsui-hint">{description}</p> : null}
          <div style={{ marginTop: '1rem' }}>{children}</div>
        </Card>
        {footer ? <div className="tsui-hint" style={{ textAlign: 'center', marginTop: '0.8rem' }}>{footer}</div> : null}
      </div>
    </div>
  );
}
