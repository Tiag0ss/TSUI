import { useState, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Avatar } from './Avatar';

export type OrgNode = {
  id: string;
  label: ReactNode;
  title?: ReactNode;
  subtitle?: ReactNode;
  name?: string;
  children?: OrgNode[];
};

function nodeName(node: OrgNode) {
  if (node.name) return node.name;
  return typeof node.label === 'string' ? node.label : undefined;
}

function OrgBranch({
  node,
  selectedId,
  collapsed,
  onToggle,
  onSelect,
}: {
  node: OrgNode;
  selectedId?: string;
  collapsed: Set<string>;
  onToggle: (id: string) => void;
  onSelect?: (id: string) => void;
}) {
  const hasChildren = Boolean(node.children?.length);
  const open = hasChildren && !collapsed.has(node.id);
  const name = nodeName(node);
  return (
    <li className="tsui-org-node">
      <div className={cx('tsui-org-card', selectedId === node.id && 'is-selected')}>
        {name ? <Avatar name={name} size="sm" /> : null}
        <button type="button" className="tsui-org-label" onClick={() => onSelect?.(node.id)}>
          <span className="tsui-org-name">{node.label}</span>
          {node.title ? <span className="tsui-org-title">{node.title}</span> : null}
          {node.subtitle ? <span className="tsui-org-subtitle">{node.subtitle}</span> : null}
        </button>
      </div>
      {hasChildren ? (
        <button
          type="button"
          className="tsui-org-toggle"
          aria-label={open ? 'Collapse' : 'Expand'}
          aria-expanded={open}
          onClick={() => onToggle(node.id)}
        >
          {open ? '▾' : '▸'}
        </button>
      ) : null}
      {open ? (
        <ul className="tsui-org-children">
          {node.children!.map((child) => (
            <OrgBranch
              key={child.id}
              node={child}
              selectedId={selectedId}
              collapsed={collapsed}
              onToggle={onToggle}
              onSelect={onSelect}
            />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function OrganizationChart({
  nodes,
  selectedId,
  onSelect,
}: {
  nodes: OrgNode[];
  selectedId?: string;
  onSelect?: (id: string) => void;
}) {
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const toggle = (id: string) => {
    setCollapsed((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="tsui-org">
      <ul className="tsui-org-root">
        {nodes.map((node) => (
          <OrgBranch key={node.id} node={node} selectedId={selectedId} collapsed={collapsed} onToggle={toggle} onSelect={onSelect} />
        ))}
      </ul>
    </div>
  );
}
