"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { entities, edges } from "@/lib/data";
import { Entity, EntityType } from "@/lib/types";
import { Badge } from "@/components/ui/primitives";
import { Cite } from "@/components/evidence/Cite";
import { EntityIcon, entityColorMap, entityTypeLabel } from "@/components/case/EntityIcon";
import { cn, confidenceLabel, riskColor, riskLabel } from "@/lib/utils";
import { X, Waypoints, Info } from "lucide-react";

const InvestigationGraph = dynamic(
  () => import("@/components/graph/InvestigationGraph").then((m) => m.InvestigationGraph),
  { ssr: false, loading: () => <div className="flex h-full items-center justify-center text-xs text-text-faint">Loading graph engine…</div> }
);

const allTypes = Array.from(new Set(entities.map((e) => e.type))) as EntityType[];

export default function GraphPage() {
  const [selected, setSelected] = useState<Entity | null>(null);
  const [activeTypes, setActiveTypes] = useState<Set<EntityType>>(new Set(allTypes));

  const relatedEdges = useMemo(
    () => (selected ? edges.filter((e) => e.source === selected.id || e.target === selected.id) : []),
    [selected]
  );

  function toggleType(t: EntityType) {
    setActiveTypes((prev) => {
      const next = new Set(prev);
      if (next.has(t)) {
        if (next.size > 1) next.delete(t);
      } else {
        next.add(t);
      }
      return next;
    });
  }

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-soft bg-surface/60 px-6 py-3">
        <div className="flex items-center gap-2">
          <Waypoints size={15} className="text-cyan" />
          <h1 className="text-sm font-semibold text-text">Investigation Graph</h1>
          <span className="font-mono text-[11px] text-text-faint">
            {entities.length} entities · {edges.length} relationships
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {allTypes.map((t) => (
            <button
              key={t}
              onClick={() => toggleType(t)}
              className={cn(
                "flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-medium transition-all",
                activeTypes.has(t)
                  ? "border-border bg-bg-raised text-text"
                  : "border-border-soft bg-transparent text-text-faint opacity-50"
              )}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: entityColorMap[t] }} />
              {entityTypeLabel[t]}
            </button>
          ))}
        </div>
      </div>

      <div className="relative flex flex-1 overflow-hidden">
        <div className="flex-1 bg-command">
          <InvestigationGraph onSelect={setSelected} filterTypes={activeTypes} />
        </div>

        <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-4 rounded-lg border border-border-soft bg-surface/90 px-3 py-2 text-[10.5px] text-text-faint backdrop-blur">
          <span className="flex items-center gap-1.5">
            <svg width="20" height="2"><line x1="0" y1="1" x2="20" y2="1" stroke="#2A3A5A" strokeWidth="2" /></svg>
            Observed
          </span>
          <span className="flex items-center gap-1.5">
            <svg width="20" height="2"><line x1="0" y1="1" x2="20" y2="1" stroke="#2A3A5A" strokeWidth="2" strokeDasharray="3,3" /></svg>
            Derived / uncertain
          </span>
          <span className="flex items-center gap-1.5">
            <Info size={11} /> Node border = risk · size = risk score
          </span>
        </div>

        <AnimatePresence>
          {selected && (
            <motion.aside
              initial={{ x: 380, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 380, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="h-full w-full max-w-[360px] shrink-0 overflow-y-auto border-l border-border-soft bg-surface"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border-soft bg-surface/95 px-5 py-4 backdrop-blur">
                <div className="flex items-center gap-2">
                  <EntityIcon type={selected.type} size={15} />
                  <span className="text-sm font-semibold text-text">Entity Detail</span>
                </div>
                <button onClick={() => setSelected(null)} className="rounded-md p-1.5 text-text-dim hover:bg-surface-2 hover:text-text">
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-5 p-5">
                <div>
                  <div className="mb-1 text-[11px] uppercase tracking-wider text-text-faint">{entityTypeLabel[selected.type]}</div>
                  <div className="text-base font-semibold text-text">{selected.label}</div>
                  {selected.sublabel && <div className="mt-0.5 text-xs text-text-dim">{selected.sublabel}</div>}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-border-soft bg-bg-raised p-3">
                    <div className="text-[10px] uppercase tracking-wider text-text-faint">Risk score</div>
                    <div className="mt-1 font-mono text-xl font-semibold" style={{ color: riskColor(selected.risk) }}>
                      {selected.risk}
                    </div>
                    <div className="text-[10.5px] text-text-faint">{riskLabel(selected.risk)}</div>
                  </div>
                  <div className="rounded-xl border border-border-soft bg-bg-raised p-3">
                    <div className="text-[10px] uppercase tracking-wider text-text-faint">Match confidence</div>
                    <div className="mt-1.5">
                      <Badge tone={selected.confidence === "high" ? "green" : selected.confidence === "ambiguous" ? "amber" : "neutral"}>
                        {confidenceLabel(selected.confidence)}
                      </Badge>
                    </div>
                  </div>
                </div>

                {selected.tags && selected.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {selected.tags.map((t) => (
                      <Badge key={t} tone="violet" className="font-mono">
                        {t}
                      </Badge>
                    ))}
                  </div>
                )}

                <div>
                  <div className="mb-2 text-[11px] uppercase tracking-wider text-text-faint">
                    Direct relationships ({relatedEdges.length})
                  </div>
                  <div className="space-y-2">
                    {relatedEdges.map((e) => {
                      const otherId = e.source === selected.id ? e.target : e.source;
                      const other = entities.find((en) => en.id === otherId);
                      const direction = e.source === selected.id ? "→" : "←";
                      return (
                        <div key={e.id} className="rounded-lg border border-border-soft bg-bg-raised px-3 py-2.5">
                          <div className="flex items-center gap-1.5 text-[12px] text-text">
                            <span className="font-mono text-[10.5px] text-cyan">{e.kind}</span>
                            <span className="text-text-faint">{direction}</span>
                            {other && <EntityIcon type={other.type} size={12} />}
                            <span className="truncate">{other?.label ?? otherId}</span>
                          </div>
                          <div className="mt-1.5 flex items-center justify-between">
                            <span className="text-[10.5px] text-text-faint">
                              {e.confidence === "high" ? "Observed link" : "Derived, needs review"}
                            </span>
                            <Cite ids={e.evidenceIds} chipKey={e.id} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
