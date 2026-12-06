import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "neutral" | "accent" | "outline" | "tba";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: "bg-surface-elevated text-ink-muted border-border",
  accent: "bg-accent-soft text-accent border-accent/35",
  outline: "bg-transparent text-ink border-border-strong",
  tba: "bg-surface text-accent border-accent/30",
};

export function Badge({ children, variant = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em]",
        VARIANT_CLASSES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
