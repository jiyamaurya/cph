"use client";

import { motion } from "framer-motion";
import { edges, entities, evidence } from "@/lib/data";
import { Card, Badge, SectionLabel } from "@/components/ui/primitives";
import { Cite } from "@/components/evidence/Cite";
import { Landmark, ArrowRight, TrendingUp } from "lucide-react";

const txns = evidence.filter((e) => e.source === "Banking");
const flowEdges = edges.filter((e) => e.kind === "TRANSFERRED_TO");

function acct(id: string) {
  return entities.find((e) => e.id === id);
}

export default function FinancialFlowPage() {
  const inbound = flowEdges.filter((e) => e.target === "ac1");
  const outbound = flowEdges.filter((e) => e.source === "ac1");
  const totalIn = inbound.reduce((sum, e) => {
    const rec = evidence.find((ev) => e.evidenceIds.includes(ev.id));
    return sum + (typeof rec?.fields.amount === "number" ? rec.fields.amount : 0);
  }, 0);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-6 py-8 lg:px-8">
      <div>
        <div className="flex items-center gap-2">
          <Landmark size={16} className="text-cyan" />
          <h1 className="text-xl font-semibold tracking-tight text-text">Financial Flow</h1>
        </div>
        <p className="mt-1 text-sm text-text-dim">
          Money-movement pattern around the flagged mule account — velocity, fan-in, and onward transfer.
        </p>
      </div>

      <Card className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <SectionLabel>Fan-in / fan-out pattern</SectionLabel>
          <Badge tone="red">HIGH_FAN_IN · 0.92 confidence</Badge>
        </div>

        <div className="flex flex-col items-stretch gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Sources */}
          <div className="flex flex-col gap-3 lg:w-1/3">
            {inbound.map((e, i) => {
              const source = acct(e.source);
              const rec = evidence.find((ev) => e.evidenceIds.includes(ev.id));
              return (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="rounded-xl border border-border-soft bg-bg-raised p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-medium text-text">{source?.label}</span>
                    <span className="font-mono text-[10px] text-text-faint">{rec?.timestamp.split(" ")[1]}</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-amber">
                      ₹{Number(rec?.fields.amount).toLocaleString("en-IN")}
                    </span>
                    <span className="font-mono text-[10px] text-text-faint">{rec?.fields.channel}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Center: mule account */}
          <div className="flex flex-1 flex-col items-center gap-2">
            <ArrowRight size={20} className="hidden text-text-faint lg:block" />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="scan-sweep relative flex w-full max-w-[220px] flex-col items-center gap-2 rounded-2xl border-2 border-red/40 bg-red/5 p-5 text-center"
            >
              <span className="pulse-ring relative h-2 w-2 rounded-full bg-red text-red" />
              <div className="text-[12.5px] font-semibold text-text">{acct("ac1")?.label}</div>
              <div className="font-mono text-lg font-bold text-red">₹{totalIn.toLocaleString("en-IN")}</div>
              <div className="text-[10.5px] text-text-faint">received in 18 minutes from 3 unrelated accounts</div>
              <Cite ids={inbound.flatMap((e) => e.evidenceIds)} chipKey="fanin-summary" />
            </motion.div>
            <ArrowRight size={20} className="hidden text-text-faint lg:block" />
          </div>

          {/* Outbound */}
          <div className="flex flex-col gap-3 lg:w-1/3">
            {outbound.map((e, i) => {
              const target = acct(e.target);
              const rec = evidence.find((ev) => e.evidenceIds.includes(ev.id));
              return (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
                  className="rounded-xl border border-amber/30 bg-amber/5 p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-medium text-text">{target?.label}</span>
                    <span className="font-mono text-[10px] text-text-faint">{rec?.timestamp.split(" ")[1]}</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-amber">
                      ₹{Number(rec?.fields.amount).toLocaleString("en-IN")}
                    </span>
                    <Badge tone="amber">Dormant → active</Badge>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="mb-4 flex items-center gap-2">
          <TrendingUp size={14} className="text-cyan" />
          <SectionLabel>Transaction ledger</SectionLabel>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-border-soft text-[10.5px] uppercase tracking-wider text-text-faint">
                <th className="pb-2.5 pr-4 font-medium">Record</th>
                <th className="pb-2.5 pr-4 font-medium">From</th>
                <th className="pb-2.5 pr-4 font-medium">To</th>
                <th className="pb-2.5 pr-4 font-medium">Amount</th>
                <th className="pb-2.5 pr-4 font-medium">Channel</th>
                <th className="pb-2.5 pr-4 font-medium">Timestamp</th>
                <th className="pb-2.5 font-medium">Rule</th>
              </tr>
            </thead>
            <tbody>
              {txns.map((t, i) => (
                <motion.tr
                  key={t.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.06 }}
                  className="border-b border-border-soft/60 last:border-0"
                >
                  <td className="py-2.5 pr-4">
                    <Cite ids={[t.id]} />
                  </td>
                  <td className="py-2.5 pr-4 font-mono text-text-dim">{String(t.fields.from)}</td>
                  <td className="py-2.5 pr-4 font-mono text-text-dim">{String(t.fields.to)}</td>
                  <td className="py-2.5 pr-4 font-mono font-semibold text-text">
                    ₹{Number(t.fields.amount).toLocaleString("en-IN")}
                  </td>
                  <td className="py-2.5 pr-4 text-text-dim">{String(t.fields.channel)}</td>
                  <td className="py-2.5 pr-4 font-mono text-[11px] text-text-faint">{t.timestamp}</td>
                  <td className="py-2.5">
                    <Badge tone={t.ruleTriggered === "DORMANT_REACTIVATION" ? "amber" : "red"} className="font-mono">
                      {t.ruleTriggered}
                    </Badge>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
