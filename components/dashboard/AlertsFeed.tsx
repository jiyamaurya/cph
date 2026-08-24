"use client";

import { Card, Badge } from "@/components/ui/primitives";
import { Cite } from "@/components/evidence/Cite";
import { alerts } from "@/lib/data";
import { motion } from "framer-motion";

const sevTone: Record<string, "red" | "amber" | "neutral"> = {
  high: "red",
  watch: "amber",
  info: "neutral",
};

export function AlertsFeed() {
  return (
    <Card initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text">Live alert feed</h3>
        <span className="pulse-ring relative h-1.5 w-1.5 rounded-full bg-red text-red" />
      </div>
      <div className="space-y-1">
        {alerts.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 + i * 0.05, duration: 0.35 }}
            className="flex items-start gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-surface-2"
          >
            <Badge tone={sevTone[a.severity]} className="mt-0.5 shrink-0 font-mono uppercase">
              {a.severity}
            </Badge>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] leading-snug text-text">
                {a.title}
                {a.evidenceIds.length > 0 && <Cite ids={a.evidenceIds} chipKey={a.id} />}
              </p>
              <div className="mt-1 flex items-center gap-2 text-[10.5px] text-text-faint">
                <span className="font-mono">{a.rule}</span>
                <span>·</span>
                <span>Case #{a.caseId}</span>
                <span>·</span>
                <span>{a.time}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}
