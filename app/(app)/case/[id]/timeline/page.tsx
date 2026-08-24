"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { timeline, entities } from "@/lib/data";
import { Card, Badge, SectionLabel, SourceTag } from "@/components/ui/primitives";
import { Cite } from "@/components/evidence/Cite";
import { EntityIcon } from "@/components/case/EntityIcon";
import { cn } from "@/lib/utils";
import { History, Filter } from "lucide-react";

const sources = ["CDR", "IPDR", "Banking", "Social"] as const;
const severityDot: Record<string, string> = {
  high: "bg-red",
  watch: "bg-amber",
  info: "bg-cyan",
};

export default function TimelinePage() {
  const [activeSources, setActiveSources] = useState<Set<string>>(new Set(sources));

  const filtered = useMemo(
    () => timeline.filter((t) => activeSources.has(t.source)),
    [activeSources]
  );

  function toggle(s: string) {
    setActiveSources((prev) => {
      const next = new Set(prev);
      if (next.has(s)) {
        if (next.size > 1) next.delete(s);
      } else next.add(s);
      return next;
    });
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-6 py-8 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <History size={16} className="text-cyan" />
            <h1 className="text-xl font-semibold tracking-tight text-text">Digital Timeline</h1>
          </div>
          <p className="mt-1 text-sm text-text-dim">
            Cross-source events reconstructed into a single, time-ordered account of activity.
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <Filter size={12} className="mr-0.5 text-text-faint" />
          {sources.map((s) => (
            <button
              key={s}
              onClick={() => toggle(s)}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[10.5px] font-medium transition-all",
                activeSources.has(s) ? "border-border bg-bg-raised text-text" : "border-border-soft text-text-faint opacity-45"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <Card className="p-6">
        <div className="relative">
          <div className="absolute bottom-2 left-[7px] top-2 w-px bg-border-soft" />
          <div className="space-y-6">
            {filtered.map((ev, i) => (
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-8"
              >
                <span
                  className={cn(
                    "absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full ring-4 ring-bg-raised/0",
                    severityDot[ev.severity]
                  )}
                  style={{ boxShadow: ev.severity === "high" ? "0 0 12px rgba(239,98,98,0.6)" : undefined }}
                />
                <div className="rounded-xl border border-border-soft bg-bg-raised p-4">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-text-faint">{ev.timestamp}</span>
                    <div className="flex items-center gap-1.5">
                      <SourceTag source={ev.source} />
                      {ev.severity === "high" && <Badge tone="red">High signal</Badge>}
                      {ev.severity === "watch" && <Badge tone="amber">Watch</Badge>}
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-text">{ev.title}</div>
                  <p className="mt-1 text-[13px] leading-relaxed text-text-dim">
                    {ev.description} <Cite ids={ev.evidenceIds} chipKey={ev.id} />
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {ev.entityIds.map((id) => {
                      const e = entities.find((en) => en.id === id);
                      if (!e) return null;
                      return (
                        <span
                          key={id}
                          className="flex items-center gap-1.5 rounded-full border border-border-soft bg-surface px-2 py-1 text-[10.5px] text-text-dim"
                        >
                          <EntityIcon type={e.type} size={11} />
                          {e.label}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Card>

      <div className="rounded-xl border border-dashed border-border-soft px-4 py-3 text-[11px] leading-relaxed text-text-faint">
        <SectionLabel className="mb-1">Reading this timeline</SectionLabel>
        Sequence reflects source timestamps only — proximity in time is an investigative lead, never proof of intent
        or causation.
      </div>
    </div>
  );
}
