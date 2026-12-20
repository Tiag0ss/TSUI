import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Button } from './Button';
import { Icon } from './Icon';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Field } from './Field';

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
  className,
  pinned: pinnedProp,
  defaultPinned = true,
  onPinnedChange,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  header?: ReactNode;
  children: ReactNode;
  className?: string;
  pinned?: boolean;
  defaultPinned?: boolean;
  onPinnedChange?: (pinned: boolean) => void;
}) {
  const [uncontrolledPinned, setUncontrolledPinned] = useState(defaultPinned);
  const pinned = pinnedProp ?? uncontrolledPinned;
  const [collapsed, setCollapsed] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pinned) setCollapsed(false);
  }, [pinned]);

  function setPinned(next: boolean) {
    if (pinnedProp == null) setUncontrolledPinned(next);
    onPinnedChange?.(next);
  }

  function onBodyScroll() {
    if (pinned || !header) return;
    const top = bodyRef.current?.scrollTop ?? 0;
    if (top <= 12) {
      setCollapsed(false);
      return;
    }
    setCollapsed(true);
  }

  const headerVisible = Boolean(header) && (pinned || !collapsed);

  return (
    <div className={cx('tsui-dynamic-page', className)}>
      <div className="tsui-dynamic-page-title">
        <div>
          <h2>{title}</h2>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
        <div className="tsui-dynamic-page-actions">
          {actions}
          {header ? (
            <Button
              size="sm"
              variant="ghost"
              icon={<Icon name={pinned ? 'pin' : 'pin-off'} />}
              aria-pressed={pinned}
              onClick={() => setPinned(!pinned)}
            >
              {pinned ? 'Unpin' : 'Pin'}
            </Button>
          ) : null}
        </div>
      </div>
      {headerVisible ? <div className="tsui-dynamic-page-header">{header}</div> : null}
      {header && !headerVisible ? (
        <button
          type="button"
          className="tsui-dynamic-page-snap"
          onClick={() => setCollapsed(false)}
        >
          Show header
        </button>
      ) : null}
      <div className="tsui-dynamic-page-body" ref={bodyRef} onScroll={onBodyScroll}>
        {children}
      </div>
    </div>
  );
}

export function DynamicSideContent({
  main,
  side,
  sidePosition = 'end',
  sideWidth = '16rem',
  showSide = true,
  equalSplit = false,
  stackBelow = 900,
  className,
}: {
  main: ReactNode;
  side: ReactNode;
  sidePosition?: 'start' | 'end';
  sideWidth?: number | string;
  showSide?: boolean;
  equalSplit?: boolean;
  stackBelow?: number;
  className?: string;
}) {
  const wide = useMediaQuery(`(min-width: ${stackBelow}px)`);
  const width = typeof sideWidth === 'number' ? `${sideWidth}px` : sideWidth;
  const stacked = !wide;
  const columns = !showSide || stacked ? '1fr' : equalSplit ? '1fr 1fr' : sidePosition === 'start' ? `${width} 1fr` : `1fr ${width}`;
  const style = { gridTemplateColumns: columns } as CSSProperties;

  return (
    <div
      className={cx(
        'tsui-dynamic-side',
        `is-${sidePosition}`,
        stacked && 'is-stacked',
        !showSide && 'is-side-hidden',
        equalSplit && 'is-equal',
        className,
      )}
      style={style}
    >
      {showSide && sidePosition === 'start' && wide ? <aside>{side}</aside> : null}
      <div>{main}</div>
      {showSide && (sidePosition === 'end' || stacked) ? <aside>{side}</aside> : null}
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

type FormContextValue = {
  errors?: Record<string, ReactNode>;
};

const FormContext = createContext<FormContextValue | null>(null);

export function Form({
  children,
  columns = 1,
  errors,
  onSubmit,
}: {
  children: ReactNode;
  columns?: 1 | 2 | 3;
  errors?: Record<string, ReactNode>;
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <FormContext.Provider value={{ errors }}>
      <form
        className={`tsui-form tsui-form-${columns}`}
        noValidate={Boolean(onSubmit)}
        onSubmit={
          onSubmit
            ? (event) => {
                event.preventDefault();
                onSubmit(event);
              }
            : undefined
        }
      >
        {children}
      </form>
    </FormContext.Provider>
  );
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
  name,
  required = false,
  hint,
  error,
  children,
}: {
  label: string;
  name?: string;
  required?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
}) {
  const form = useContext(FormContext);
  return (
    <div className="tsui-form-item">
      <Field label={label} htmlFor={name} required={required} hint={hint} error={error ?? (name ? form?.errors?.[name] : undefined)}>
        {children}
      </Field>
    </div>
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
