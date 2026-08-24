"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";
import { Card } from "@/components/ui/primitives";
import { Briefcase, AlertTriangle, Users, Clock } from "lucide-react";

function Counter({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => v.toFixed(decimals));
  useEffect(() => {
    const controls = animate(mv, value, { duration: 1.1, ease: [0.16, 1, 0.3, 1] });
    return controls.stop;
  }, [value, mv]);
  return <motion.span>{rounded}</motion.span>;
}

const stats = [
  { icon: Briefcase, label: "Active Cases", value: 3, sub: "1 critical priority", tone: "cyan" as const },
  { icon: AlertTriangle, label: "Open Alerts", value: 14, sub: "6 high severity", tone: "red" as const },
  { icon: Users, label: "Entities Tracked", value: 54, sub: "across 4 cases", tone: "violet" as const },
  { icon: Clock, label: "Avg. Time to Lead", value: 6.4, decimals: 1, sub: "minutes, down 22%", tone: "green" as const },
];

const iconTone: Record<string, string> = {
  cyan: "bg-cyan/10 text-cyan",
  red: "bg-red/10 text-red",
  violet: "bg-violet/10 text-violet",
  green: "bg-green/10 text-green",
};

export function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s, i) => (
        <Card
          key={s.label}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
          className="p-5"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${iconTone[s.tone]}`}>
              <s.icon size={16} />
            </div>
          </div>
          <div className="font-mono text-2xl font-semibold text-text">
            <Counter value={s.value} decimals={s.decimals} />
          </div>
          <div className="mt-1 text-xs text-text-dim">{s.label}</div>
          <div className="mt-2 text-[11px] text-text-faint">{s.sub}</div>
        </Card>
      ))}
    </div>
  );
}
