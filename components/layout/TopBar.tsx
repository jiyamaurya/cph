"use client";

import { usePathname, useParams } from "next/navigation";
import { Search, Bell, Settings, ChevronRight } from "lucide-react";
import { cases } from "@/lib/data";

const routeLabels: Record<string, string> = {
  "": "Overview",
  graph: "Investigation Graph",
  timeline: "Digital Timeline",
  financial: "Financial Flow",
  map: "Geospatial View",
  copilot: "AI Copilot",
  evidence: "Evidence Viewer",
  report: "Report Generator",
};

export function TopBar() {
  const pathname = usePathname();
  const params = useParams();
  const caseId = params?.id as string | undefined;

  let crumb: React.ReactNode = "Command Center";
  if (pathname === "/dashboard") crumb = "Command Center";
  else if (caseId) {
    const c = cases.find((x) => x.id === caseId);
    const seg = pathname.split(`/case/${caseId}`)[1]?.replace("/", "") ?? "";
    crumb = (
      <span className="flex items-center gap-1.5">
        <span className="text-text-dim">Case #{caseId}</span>
        <ChevronRight size={13} className="text-text-faint" />
        <span>{routeLabels[seg] ?? "Overview"}</span>
      </span>
    );
  }

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border-soft bg-bg/80 px-6 backdrop-blur">
      <div className="text-sm font-medium text-text">{crumb}</div>

      <div className="flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-faint" />
          <input
            placeholder="Search entities, evidence, cases…"
            className="w-72 rounded-lg border border-border bg-bg-raised py-2 pl-9 pr-3 text-xs text-text placeholder:text-text-faint outline-none focus:border-cyan/50 focus:ring-2 focus:ring-cyan/10"
          />
        </div>
        <button className="relative rounded-lg p-2 text-text-dim transition-colors hover:bg-surface-2 hover:text-text">
          <Bell size={16} />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-red" />
        </button>
        <button className="rounded-lg p-2 text-text-dim transition-colors hover:bg-surface-2 hover:text-text">
          <Settings size={16} />
        </button>
        <div className="ml-1 flex items-center gap-2 border-l border-border-soft pl-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan/15 font-mono text-[11px] font-semibold text-cyan">
            RB
          </div>
          <div className="hidden leading-tight md:block">
            <div className="text-xs font-medium text-text">R. Bhandari</div>
            <div className="text-[10px] text-text-faint">Analyst · Cyber Cell</div>
          </div>
        </div>
      </div>
    </header>
  );
}
