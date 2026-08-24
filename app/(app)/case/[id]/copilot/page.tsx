"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { copilotSeed, storyClaims } from "@/lib/data";
import { CopilotMessage } from "@/lib/types";
import { Cite } from "@/components/evidence/Cite";
import { Badge } from "@/components/ui/primitives";
import { BotMessageSquare, Send, ShieldCheck, Sparkles } from "lucide-react";
import { AurumMark } from "@/components/ui/AurumMark";

const canned: Record<string, CopilotMessage> = {
  "Show the shortest path between Subject A and K. Sethi": {
    id: "r1",
    role: "aurum",
    text: "Shortest path: Unknown Subject A → R. Malhotra → K. Sethi, via two observed CALLED edges — 2 hops, both high-confidence.",
    claims: [storyClaims[2]],
    suggestions: ["Who else shares IMEI •••8841?", "Generate the case report"],
  },
  "Who else shares IMEI •••8841?": {
    id: "r2",
    role: "aurum",
    text: "IMEI •••8841 is used by two SIMs — Subject A's registered phone and an unregistered SIM active 3 hours later, treated as the same physical device.",
    claims: [storyClaims[3]],
    suggestions: ["Generate the case report", "Why is account ••4471 flagged?"],
  },
  "Generate the case report": {
    id: "r3",
    role: "aurum",
    text: "I've queued a full report — narrative, graph snapshot, timeline, and evidence appendix. Open the Report Generator to export it as a PDF.",
    suggestions: ["Why is account ••4471 flagged?"],
  },
  "Why is account ••4471 flagged?": copilotSeed[1],
};

export default function CopilotPage() {
  const [messages, setMessages] = useState<CopilotMessage[]>(copilotSeed);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const idCounter = useRef(0);
  function nextId(prefix: string) {
    idCounter.current += 1;
    return `${prefix}${idCounter.current}`;
  }

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  function send(text: string) {
    if (!text.trim()) return;
    const userMsg: CopilotMessage = { id: nextId("u"), role: "analyst", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      const reply = canned[text] ?? {
        id: "fallback",
        role: "aurum" as const,
        text: "That query isn't in the allowlisted intent catalogue for this demo — try one of the suggestions below, or ask about account ••4471, the shared IMEI, or the shortest path between entities.",
        suggestions: ["Why is account ••4471 flagged?", "Show the shortest path between Subject A and K. Sethi"],
      };
      setMessages((prev) => [...prev, { ...reply, id: nextId("a") }]);
      setThinking(false);
    }, 900);
  }

  return (
    <div className="mx-auto flex h-[calc(100vh-4rem)] max-w-3xl flex-col px-6 py-8 lg:px-8">
      <div className="mb-4 flex items-center gap-2">
        <BotMessageSquare size={16} className="text-cyan" />
        <h1 className="text-xl font-semibold tracking-tight text-text">AI Copilot</h1>
      </div>
      <div className="mb-4 flex items-center gap-2 rounded-lg border border-cyan/20 bg-cyan/5 px-3.5 py-2.5 text-[11.5px] text-text-dim">
        <ShieldCheck size={13} className="shrink-0 text-cyan" />
        Grounded, never guessing — every answer is translated from pre-computed evidence bundles through a validated
        intent catalogue, never free-form query execution or invented facts.
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto pr-1">
        {messages.map((m) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className={`flex gap-3 ${m.role === "analyst" ? "flex-row-reverse" : ""}`}
          >
            <div className="mt-0.5 shrink-0">
              {m.role === "aurum" ? (
                <AurumMark size={26} />
              ) : (
                <div className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-surface-2 font-mono text-[10px] font-semibold text-text-dim">
                  RB
                </div>
              )}
            </div>
            <div className={`max-w-[85%] rounded-2xl border p-4 ${m.role === "aurum" ? "border-border-soft bg-surface" : "border-cyan/20 bg-cyan/[0.06]"}`}>
              <p className="text-[13.5px] leading-relaxed text-text">{m.text}</p>
              {m.claims && (
                <div className="mt-3 space-y-2">
                  {m.claims.map((c) => (
                    <div key={c.id} className="rounded-lg border border-border-soft bg-bg-raised p-2.5">
                      <p className="text-[12px] leading-relaxed text-text-dim">
                        {c.text} <Cite ids={c.evidenceIds} chipKey={c.id} />
                      </p>
                      <div className="mt-1.5 flex items-center gap-2 font-mono text-[10px] text-text-faint">
                        <span className="text-cyan/80">{c.rule}</span>
                        <span>confidence {c.confidence.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {m.suggestions && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {m.suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="flex items-center gap-1.5 rounded-full border border-cyan/25 bg-cyan/5 px-2.5 py-1 text-[11px] text-cyan/90 transition-colors hover:border-cyan/50 hover:bg-cyan/10"
                    >
                      <Sparkles size={10} /> {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}

        <AnimatePresence>
          {thinking && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-3">
              <AurumMark size={26} />
              <div className="flex items-center gap-1.5 rounded-2xl border border-border-soft bg-surface px-4 py-3">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full bg-cyan"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.18 }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="mt-4 flex items-center gap-2 rounded-xl border border-border bg-surface p-1.5"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about an entity, evidence, or relationship…"
          className="flex-1 bg-transparent px-3 py-2 text-sm text-text placeholder:text-text-faint outline-none"
        />
        <Badge className="hidden font-mono sm:inline-flex">Allowlisted queries only</Badge>
        <button
          type="submit"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan text-[#06231f] transition-transform hover:bg-[#54e0da] active:scale-95"
        >
          <Send size={15} />
        </button>
      </form>
    </div>
  );
}
