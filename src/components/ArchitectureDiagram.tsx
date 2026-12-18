'use client';

import { useState } from 'react';
import { ArchNode } from '@/data/profile';
import { ArrowRight } from 'lucide-react';

interface ArchitectureDiagramProps {
  nodes: ArchNode[];
  title: string;
}

const LAYER_LABELS: Record<ArchNode['layer'], string> = {
  client: 'INGRESS / CLIENT',
  edge: 'BOUNDARY / RELAY',
  core: 'EXECUTION CORE',
  store: 'PERSISTENCE / OUTPUT',
};

export function ArchitectureDiagram({ nodes, title }: ArchitectureDiagramProps) {
  const [activeId, setActiveId] = useState<string>(nodes[0]?.id ?? '');
  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];

  if (!nodes.length) return null;

  return (
    <div
      className="border border-line bg-surface/60 p-4 sm:p-5"
      aria-label={`Interactive system architecture diagram for ${title}`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          SYSTEM TOPOLOGY · SELECT ANY STAGE TO INSPECT
        </span>
        <span className="font-mono text-[11px] text-accent">
          {nodes.length} STAGES
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node, idx) => {
          const isSelected = node.id === activeNode?.id;
          return (
            <div key={node.id} className="flex items-stretch gap-2">
              <button
                type="button"
                onClick={() => setActiveId(node.id)}
                aria-pressed={isSelected}
                className={`group relative flex-1 border p-3 text-left transition-colors ${
                  isSelected
                    ? 'border-accent bg-paper text-ink'
                    : 'border-line bg-paper/50 text-ink hover:border-ink/60 hover:bg-paper'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider ${
                      isSelected ? 'text-accent' : 'text-muted'
                    }`}
                  >
                    0{idx + 1} · {LAYER_LABELS[node.layer]}
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-semibold tracking-tight text-ink">
                  {node.label}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-muted">
                  {node.sublabel}
                </div>
              </button>
              {idx < nodes.length - 1 && (
                <div className="hidden items-center text-muted/60 lg:flex" aria-hidden="true">
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {activeNode && (
        <div className="mt-3 border-t border-line pt-3">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
              [{activeNode.label}]
            </span>
            <p className="text-xs leading-relaxed text-ink/90 sm:text-sm">
              {activeNode.detail}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
