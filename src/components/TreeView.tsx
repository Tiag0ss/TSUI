import { useState, type ReactNode } from 'react';
import { Icon } from './Icon';

export type TreeNode = {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  children?: TreeNode[];
};

function TreeItems({
  nodes,
  expanded,
  selectedId,
  onToggle,
  onSelect,
  depth,
}: {
  nodes: TreeNode[];
  expanded: Set<string>;
  selectedId?: string;
  onToggle: (id: string) => void;
  onSelect?: (id: string) => void;
  depth: number;
}) {
  return (
    <ul className="tsui-tree" role={depth === 0 ? 'tree' : 'group'}>
      {nodes.map((node) => {
        const hasChildren = Boolean(node.children?.length);
        const open = expanded.has(node.id);
        return (
          <li key={node.id} role="treeitem" aria-expanded={hasChildren ? open : undefined} aria-selected={selectedId === node.id}>
            <div className={`tsui-tree-row${selectedId === node.id ? ' is-selected' : ''}`} style={{ paddingLeft: `${0.35 + depth * 0.95}rem` }}>
              {hasChildren ? (
                <button type="button" className="tsui-tree-toggle" onClick={() => onToggle(node.id)} aria-label={open ? 'Collapse' : 'Expand'}>
                  <Icon name={open ? 'chevron-down' : 'chevron-right'} size={14} />
                </button>
              ) : (
                <span className="tsui-tree-toggle" />
              )}
              <button type="button" className="tsui-tree-label" onClick={() => onSelect?.(node.id)}>
                <span className="tsui-tree-icon">{node.icon ?? <Icon name={hasChildren ? 'folder' : 'file'} size={15} />}</span>
                <span>{node.label}</span>
              </button>
            </div>
            {hasChildren && open ? (
              <TreeItems
                nodes={node.children!}
                expanded={expanded}
                selectedId={selectedId}
                onToggle={onToggle}
                onSelect={onSelect}
                depth={depth + 1}
              />
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function TreeView({
  nodes,
  defaultExpandedIds,
  selectedId,
  onSelect,
}: {
  nodes: TreeNode[];
  defaultExpandedIds?: string[];
  selectedId?: string;
  onSelect?: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState(() => new Set(defaultExpandedIds ?? nodes.map((node) => node.id)));
  return (
    <div className="tsui-tree-view">
      <TreeItems
        nodes={nodes}
        expanded={expanded}
        selectedId={selectedId}
        onSelect={onSelect}
        depth={0}
        onToggle={(id) =>
          setExpanded((current) => {
            const next = new Set(current);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
          })
        }
      />
    </div>
  );
}
