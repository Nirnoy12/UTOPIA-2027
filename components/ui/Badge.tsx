import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "neutral" | "accent" | "highlight" | "outline" | "tba";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: "bg-surface text-ink border-border-strong",
  accent: "bg-accent-soft text-accent border-accent/40",
  highlight: "bg-highlight text-highlight-ink border-ink/80 shadow-[2px_2px_0_var(--color-text)]",
  outline: "bg-transparent text-ink border-border-strong",
  tba: "bg-surface-elevated text-ink border-dashed border-border-strong",
};

export function Badge({ children, variant = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]",
        VARIANT_CLASSES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
