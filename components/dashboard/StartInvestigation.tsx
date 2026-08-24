"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Card, Button, Input } from "@/components/ui/primitives";
import { Fingerprint, FileSearch2, MapPinned, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const modes = [
  { id: "entity", label: "Entity-led", icon: Fingerprint, placeholder: "Phone, account, handle, or IP…", helper: "Start from something you already know." },
  { id: "evidence", label: "Evidence-led", icon: FileSearch2, placeholder: "Transaction ID, record ID, or file…", helper: "Start from a clue with an unknown identity." },
  { id: "event", label: "Event-led", icon: MapPinned, placeholder: "Incident window, e.g. Sector 18, Aug 20 13:00–15:00…", helper: "Start from an incident window, suspect unknown." },
] as const;

export function StartInvestigation() {
  const [active, setActive] = useState<(typeof modes)[number]["id"]>("entity");
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const current = modes.find((m) => m.id === active)!;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/case/2047"), 700);
  }

  return (
    <Card initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-text">Start an investigation</h3>
          <p className="mt-1 text-xs text-text-dim">Choose the entry point that matches what you have.</p>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => setActive(m.id)}
            className={cn(
              "flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left transition-all",
              active === m.id
                ? "border-cyan/50 bg-cyan/[0.07] text-text"
                : "border-border-soft bg-bg-raised text-text-dim hover:border-border"
            )}
          >
            <m.icon size={16} className={active === m.id ? "text-cyan" : "text-text-faint"} />
            <span className="text-[13px] font-medium">{m.label}</span>
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <label className="mb-1.5 block text-xs text-text-faint">{current.helper}</label>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <Input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={current.placeholder}
                className="sm:flex-1"
              />
              <Button type="submit" disabled={loading} className="shrink-0">
                {loading ? "Opening…" : "Investigate"} <ArrowRight size={15} />
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </form>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {["+91 98•••4471", "txn_0193", "Sector 18, Aug 20"].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setValue(s)}
            className="rounded-full border border-border-soft bg-bg-raised px-2.5 py-1 font-mono text-[10.5px] text-text-faint transition-colors hover:border-cyan/40 hover:text-cyan"
          >
            {s}
          </button>
        ))}
      </div>
    </Card>
  );
}
