"use client";

import Link from "next/link";
import { usePathname, useParams } from "next/navigation";
import { motion } from "framer-motion";
import { AurumMark } from "@/components/ui/AurumMark";
import { cn, riskColor } from "@/lib/utils";
import { cases } from "@/lib/data";
import {
  LayoutGrid,
  Workflow,
  GitFork,
  History,
  Landmark,
  MapPinned,
  BotMessageSquare,
  FileSearch,
  FileOutput,
  ChevronLeft,
  FolderOpen,
  LogOut,
} from "lucide-react";

const caseTabs = [
  { href: "", label: "Overview", icon: Workflow },
  { href: "/graph", label: "Investigation Graph", icon: GitFork },
  { href: "/timeline", label: "Digital Timeline", icon: History },
  { href: "/financial", label: "Financial Flow", icon: Landmark },
  { href: "/map", label: "Geospatial View", icon: MapPinned },
  { href: "/copilot", label: "AI Copilot", icon: BotMessageSquare },
  { href: "/evidence", label: "Evidence Viewer", icon: FileSearch },
  { href: "/report", label: "Report Generator", icon: FileOutput },
];

export function Sidebar() {
  const pathname = usePathname();
  const params = useParams();
  const caseId = (params?.id as string) ?? null;
  const inCase = pathname.startsWith("/case/") && caseId;
  const activeCase = cases.find((c) => c.id === caseId) ?? cases[0];

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-border-soft bg-surface">
      <div className="flex items-center gap-2.5 border-b border-border-soft px-5 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <AurumMark size={24} />
          <span className="font-mono text-sm font-semibold tracking-[0.14em]">AURUM</span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <NavItem href="/dashboard" icon={LayoutGrid} label="Command Center" active={pathname === "/dashboard"} />

        <div className="mt-5">
          <div className="mb-2 flex items-center gap-1.5 px-3 font-mono text-[10px] uppercase tracking-widest text-text-faint">
            <FolderOpen size={11} /> Recent Cases
          </div>
          <div className="space-y-0.5">
            {cases.map((c) => (
              <Link
                key={c.id}
                href={`/case/${c.id}`}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12.5px] transition-colors",
                  caseId === c.id ? "bg-cyan/10 text-cyan" : "text-text-dim hover:bg-surface-2 hover:text-text"
                )}
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: riskColor(c.riskScore) }}
                />
                <span className="truncate">Case #{c.id}</span>
              </Link>
            ))}
          </div>
        </div>

        {inCase && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.3 }}
            className="mt-6"
          >
            <div className="mb-2 flex items-center justify-between px-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-text-faint">
                Case #{activeCase.id}
              </span>
              <Link href="/dashboard" className="text-text-faint hover:text-text">
                <ChevronLeft size={12} />
              </Link>
            </div>
            <div className="space-y-0.5">
              {caseTabs.map((t) => {
                const href = `/case/${activeCase.id}${t.href}`;
                const active = pathname === href;
                return (
                  <Link
                    key={t.label}
                    href={href}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12.5px] transition-colors",
                      active
                        ? "bg-cyan/10 text-cyan"
                        : "text-text-dim hover:bg-surface-2 hover:text-text"
                    )}
                  >
                    <t.icon size={14} />
                    {t.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>

      <div className="border-t border-border-soft p-3">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[12.5px] text-text-faint transition-colors hover:bg-surface-2 hover:text-text"
        >
          <LogOut size={14} />
          Exit to landing
        </Link>
      </div>
    </aside>
  );
}

function NavItem({
  href,
  icon: Icon,
  label,
  active,
}: {
  href: string;
  icon: typeof LayoutGrid;
  label: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors",
        active ? "bg-cyan/10 text-cyan" : "text-text-dim hover:bg-surface-2 hover:text-text"
      )}
    >
      <Icon size={15} />
      {label}
    </Link>
  );
}
