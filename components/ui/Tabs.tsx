"use client";

import { KeyboardEvent, ReactNode, useId } from "react";
import { motion } from "framer-motion";
import { MOTION_TOKENS } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface TabOption<T extends string> {
  id: T;
  label: string;
  count?: number;
}

interface TabsProps<T extends string> {
  items: ReadonlyArray<TabOption<T>>;
  value: T;
  onChange: (next: T) => void;
  layoutId?: string;
  ariaLabel?: string;
  className?: string;
  children?: ReactNode;
}

export function Tabs<T extends string>({
  items,
  value,
  onChange,
  layoutId = "tabs-active-pill",
  ariaLabel = "Filter options",
  className,
}: TabsProps<T>) {
  const baseId = useId();

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      onChange(items[(idx + 1) % items.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      onChange(items[(idx - 1 + items.length) % items.length].id);
    } else if (e.key === "Home") {
      e.preventDefault();
      onChange(items[0].id);
    } else if (e.key === "End") {
      e.preventDefault();
      onChange(items[items.length - 1].id);
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-lg border border-border bg-surface p-1.5 shadow-elev-1",
        className
      )}
    >
      {items.map((item, idx) => {
        const isSelected = item.id === value;
        return (
          <button
            key={item.id}
            id={`${baseId}-tab-${item.id}`}
            role="tab"
            type="button"
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={(e) => onKeyDown(e, idx)}
            className={cn(
              "relative z-10 inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-fast",
              isSelected ? "text-accent-ink" : "text-ink-muted hover:text-ink"
            )}
          >
            {isSelected && (
              <motion.span
                layoutId={layoutId}
                transition={MOTION_TOKENS.springs.spring}
                className="absolute inset-0 -z-10 rounded-md bg-accent shadow-elev-2"
              />
            )}
            <span>{item.label}</span>
            {typeof item.count === "number" && (
              <span
                className={cn(
                  "font-mono text-[11px] tabular-nums-strict",
                  isSelected ? "text-accent-ink/80" : "text-ink-subtle"
                )}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
