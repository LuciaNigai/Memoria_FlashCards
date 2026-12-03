import type { DeckNode } from '../types/deck';

export interface DeckTreeNodeProps {
  node: DeckNode;
  depth: number;
  selectedId: string;
  expandedIds: Record<string, boolean>;
  onSelect: (id: string) => void;
  onToggleExpand: (id: string) => void;
}

export function DeckTreeNode({
  node,
  depth,
  selectedId,
  expandedIds,
  onSelect,
  onToggleExpand,
}: DeckTreeNodeProps) {
  const hasChildren = Boolean(node.children && node.children.length > 0);
  const isExpanded = expandedIds[node.id] ?? false;
  const isSelected = selectedId === node.id;

  return (
    <div>
      <div
        onClick={() => onSelect(node.id)}
        style={{ paddingLeft: `${depth * 18 + 12}px` }}
        className={`group flex cursor-pointer items-center justify-between rounded-lg py-2 pr-3 text-sm transition-colors ${
          isSelected
            ? 'bg-indigo-50 font-medium text-indigo-700'
            : 'text-slate-700 hover:bg-slate-100'
        }`}
      >
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (hasChildren) onToggleExpand(node.id);
            }}
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded text-xs text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 ${
              hasChildren ? 'visible' : 'invisible'
            }`}
            aria-label={isExpanded ? 'Collapse deck' : 'Expand deck'}
          >
            {isExpanded ? '▾' : '▸'}
          </button>

          <span className="text-base leading-none text-amber-500">
            {hasChildren ? (isExpanded ? '📂' : '📁') : '🗂️'}
          </span>

          <span className="truncate">{node.name}</span>
        </div>

        <span className="ml-2 shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-normal text-slate-500 group-hover:bg-white">
          {node.cardCount}
        </span>
      </div>

      {hasChildren && isExpanded && (
        <div className="mt-0.5 space-y-0.5">
          {node.children!.map((child) => (
            <DeckTreeNode
              key={child.id}
              node={child}
              depth={depth + 1}
              selectedId={selectedId}
              expandedIds={expandedIds}
              onSelect={onSelect}
              onToggleExpand={onToggleExpand}
            />
          ))}
        </div>
      )}
    </div>
  );
}
