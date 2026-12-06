import { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ElevationLevel = 0 | 1 | 2 | 3 | 4;

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  elevation?: ElevationLevel;
  interactive?: boolean;
}

const ELEVATION_CLASSES: Record<ElevationLevel, string> = {
  0: "shadow-elev-0 bg-bg border-border",
  1: "shadow-elev-1 bg-surface border-border",
  2: "shadow-elev-2 bg-surface border-border-strong",
  3: "shadow-elev-3 bg-surface-elevated border-border-strong",
  4: "shadow-elev-4 bg-surface-elevated border-accent/40",
};

export function Card({
  children,
  elevation = 1,
  interactive = false,
  className,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border p-6 transition-all duration-fast ease-enter sm:p-7",
        ELEVATION_CLASSES[elevation],
        interactive &&
          "hover:-translate-y-0.5 hover:border-border-strong hover:shadow-elev-3 active:translate-y-[1px] active:shadow-pressed",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
