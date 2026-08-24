"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { evidence } from "@/lib/data";
import { useEvidence } from "@/components/evidence/EvidenceProvider";
import { Card, SourceTag, SectionLabel, Input } from "@/components/ui/primitives";
import { FileSearch, Hash, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const sources = ["CDR", "IPDR", "Banking", "Social", "Identity"] as const;

export default function EvidenceViewerPage() {
  const [activeSources, setActiveSources] = useState<Set<string>>(new Set(sources));
  const [query, setQuery] = useState("");
  const { show } = useEvidence();

  const filtered = useMemo(() => {
    return evidence.filter((e) => {
      if (!activeSources.has(e.source)) return false;
      if (!query) return true;
      const q = query.toLowerCase();
      return e.summary.toLowerCase().includes(q) || e.id.toLowerCase().includes(q) || (e.ruleTriggered ?? "").toLowerCase().includes(q);
    });
  }, [activeSources, query]);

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
    <div className="mx-auto max-w-5xl space-y-6 px-6 py-8 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <FileSearch size={16} className="text-cyan" />
            <h1 className="text-xl font-semibold tracking-tight text-text">Evidence Viewer</h1>
          </div>
          <p className="mt-1 text-sm text-text-dim">{evidence.length} immutable, hash-verified source records for this case.</p>
        </div>
        <div className="relative">
          <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-faint" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search evidence, rule, ID…"
            className="w-64 pl-9"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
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

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {filtered.map((rec, i) => (
          <motion.button
            key={rec.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i * 0.03, 0.4), duration: 0.35 }}
            onClick={() => show([rec.id], `viewer-${rec.id}`)}
            className="flex flex-col items-start gap-2.5 rounded-xl border border-border-soft bg-surface p-4 text-left transition-all hover:border-cyan/40 hover:bg-surface-2"
          >
            <div className="flex w-full items-center justify-between">
              <SourceTag source={rec.source} />
              <span className="flex items-center gap-1 font-mono text-[10px] text-text-faint">
                <Hash size={9} /> {rec.id}
              </span>
            </div>
            <p className="text-[13px] leading-snug text-text">{rec.summary}</p>
            <div className="flex w-full items-center justify-between font-mono text-[10.5px] text-text-faint">
              <span>{rec.timestamp}</span>
              {rec.ruleTriggered && <span className="text-cyan/80">{rec.ruleTriggered}</span>}
            </div>
          </motion.button>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="p-10 text-center">
          <SectionLabel className="justify-center">No matching records</SectionLabel>
          <p className="mt-2 text-sm text-text-dim">Try a different search term or enable more sources.</p>
        </Card>
      )}
    </div>
  );
}
