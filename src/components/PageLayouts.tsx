import { useState, type ReactNode } from 'react';
import { Icon } from './Icon';
import { useMediaQuery } from '../hooks/useMediaQuery';

export function Bar({
  start,
  middle,
  end,
}: {
  start?: ReactNode;
  middle?: ReactNode;
  end?: ReactNode;
}) {
  return (
    <div className="tsui-bar">
      <div className="tsui-bar-start">{start}</div>
      <div className="tsui-bar-middle">{middle}</div>
      <div className="tsui-bar-end">{end}</div>
    </div>
  );
}

export function Page({
  header,
  footer,
  children,
}: {
  header?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="tsui-page">
      {header ? <div className="tsui-page-header">{header}</div> : null}
      <div className="tsui-page-body">{children}</div>
      {footer ? <div className="tsui-page-footer">{footer}</div> : null}
    </div>
  );
}

export function Panel({
  header,
  children,
  defaultCollapsed = false,
}: {
  header: ReactNode;
  children: ReactNode;
  defaultCollapsed?: boolean;
}) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  return (
    <section className={`tsui-panel${collapsed ? ' is-collapsed' : ''}`}>
      <button type="button" className="tsui-panel-header" aria-expanded={!collapsed} onClick={() => setCollapsed((value) => !value)}>
        <span>{header}</span>
        <Icon name={collapsed ? 'chevron-down' : 'chevron-up'} />
      </button>
      {collapsed ? null : <div className="tsui-panel-body">{children}</div>}
    </section>
  );
}

export function DynamicPage({
  title,
  subtitle,
  actions,
  header,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  header?: ReactNode;
  children: ReactNode;
}) {
  const [pinned, setPinned] = useState(true);
  return (
    <div className="tsui-dynamic-page">
      <div className="tsui-dynamic-page-title">
        <div>
          <h2>{title}</h2>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
        <div className="tsui-dynamic-page-actions">
          {actions}
          <button type="button" onClick={() => setPinned((value) => !value)}>
            <Icon name="pin" /> {pinned ? 'Unpin' : 'Pin'}
          </button>
        </div>
      </div>
      {pinned && header ? <div className="tsui-dynamic-page-header">{header}</div> : null}
      <div className="tsui-dynamic-page-body">{children}</div>
    </div>
  );
}

export function DynamicSideContent({
  main,
  side,
  sidePosition = 'end',
}: {
  main: ReactNode;
  side: ReactNode;
  sidePosition?: 'start' | 'end';
}) {
  const wide = useMediaQuery('(min-width: 900px)');
  return (
    <div className={`tsui-dynamic-side is-${sidePosition}${wide ? '' : ' is-stacked'}`}>
      {sidePosition === 'start' && wide ? <aside>{side}</aside> : null}
      <div>{main}</div>
      {sidePosition === 'end' || !wide ? <aside>{side}</aside> : null}
    </div>
  );
}

export type FlexibleColumnLayoutMode =
  | 'OneColumn'
  | 'TwoColumnsStartExpanded'
  | 'TwoColumnsMidExpanded'
  | 'ThreeColumnsMidExpanded';

export function FlexibleColumnLayout({
  layout = 'TwoColumnsMidExpanded',
  start,
  mid,
  end,
}: {
  layout?: FlexibleColumnLayoutMode;
  start: ReactNode;
  mid?: ReactNode;
  end?: ReactNode;
}) {
  return (
    <div className={`tsui-fcl tsui-fcl-${layout}`}>
      <section>{start}</section>
      {layout !== 'OneColumn' ? <section>{mid}</section> : null}
      {layout === 'ThreeColumnsMidExpanded' ? <section>{end}</section> : null}
    </div>
  );
}

export type ObjectPageSection = {
  id: string;
  title: string;
  content: ReactNode;
};

export function ObjectPage({
  title,
  subtitle,
  header,
  sections,
}: {
  title: string;
  subtitle?: string;
  header?: ReactNode;
  sections: ObjectPageSection[];
}) {
  return (
    <article className="tsui-object-page">
      <header>
        <h2>{title}</h2>
        {subtitle ? <p>{subtitle}</p> : null}
        {header}
        <nav>
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            >
              {section.title}
            </button>
          ))}
        </nav>
      </header>
      {sections.map((section) => (
        <section key={section.id} id={section.id}>
          <h3>{section.title}</h3>
          {section.content}
        </section>
      ))}
    </article>
  );
}

export function Form({
  children,
  columns = 1,
}: {
  children: ReactNode;
  columns?: 1 | 2 | 3;
}) {
  return <div className={`tsui-form tsui-form-${columns}`}>{children}</div>;
}

export function FormGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="tsui-form-group">
      <legend>{title}</legend>
      {children}
    </fieldset>
  );
}

export function FormItem({
  label,
  required = false,
  children,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="tsui-form-item">
      <span>
        {label}
        {required ? ' *' : ''}
      </span>
      {children}
    </label>
  );
}

export function CardHeader({
  title,
  subtitle,
  avatar,
  action,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  avatar?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="tsui-card-header">
      {avatar ? <div className="tsui-card-header-avatar">{avatar}</div> : null}
      <div className="tsui-card-header-text">
        <strong>{title}</strong>
        {subtitle ? <span>{subtitle}</span> : null}
      </div>
      {action ? <div className="tsui-card-header-action">{action}</div> : null}
    </div>
  );
}
