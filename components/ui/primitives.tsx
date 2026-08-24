"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}) {
  const variants: Record<string, string> = {
    primary:
      "bg-cyan text-[#06231f] hover:bg-[#54e0da] shadow-[0_0_0_1px_rgba(61,214,208,0.4),0_8px_24px_-8px_rgba(61,214,208,0.5)]",
    secondary:
      "bg-surface-2 text-text border border-border hover:border-cyan/50 hover:bg-[#1b2540]",
    ghost: "bg-transparent text-text-dim hover:text-text hover:bg-surface-2",
    danger: "bg-red/15 text-red border border-red/30 hover:bg-red/25",
  };
  const sizes: Record<string, string> = {
    sm: "text-xs px-2.5 py-1.5 rounded-md gap-1.5",
    md: "text-sm px-4 py-2.5 rounded-lg gap-2",
    lg: "text-base px-6 py-3.5 rounded-xl gap-2.5",
  };
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-medium transition-all duration-200 active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Badge({
  className,
  tone = "neutral",
  children,
}: {
  className?: string;
  tone?: "neutral" | "cyan" | "amber" | "red" | "green" | "violet";
  children: ReactNode;
}) {
  const tones: Record<string, string> = {
    neutral: "bg-surface-2 text-text-dim border-border-soft",
    cyan: "bg-cyan/10 text-cyan border-cyan/25",
    amber: "bg-amber/10 text-amber border-amber/25",
    red: "bg-red/10 text-red border-red/25",
    green: "bg-green/10 text-green border-green/25",
    violet: "bg-violet/10 text-violet border-violet/25",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium tracking-wide",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function Card({
  className,
  children,
  ...props
}: HTMLMotionProps<"div">) {
  return (
    <motion.div
      className={cn(
        "grain-card rounded-2xl border border-border-soft",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function Input({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-lg border border-border bg-bg-raised px-3.5 py-2.5 text-sm text-text placeholder:text-text-faint outline-none transition-colors focus:border-cyan/60 focus:ring-2 focus:ring-cyan/15",
        className
      )}
      {...props}
    />
  );
}

export function SourceTag({ source }: { source: string }) {
  const map: Record<string, { tone: "cyan" | "amber" | "green" | "violet" | "neutral"; label: string }> = {
    CDR: { tone: "cyan", label: "CDR" },
    IPDR: { tone: "violet", label: "IPDR" },
    Banking: { tone: "amber", label: "Banking" },
    Social: { tone: "green", label: "Social" },
    Identity: { tone: "neutral", label: "Identity" },
  };
  const m = map[source] ?? { tone: "neutral" as const, label: source };
  return (
    <Badge tone={m.tone} className="font-mono uppercase">
      {m.label}
    </Badge>
  );
}

export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-text-faint", className)}>
      {children}
    </div>
  );
}

export function Divider({ className }: { className?: string }) {
  return <div className={cn("h-px w-full bg-border-soft", className)} />;
}
