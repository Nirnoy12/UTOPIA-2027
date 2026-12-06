import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Heading = "h2",
  align = "left",
  className,
}: SectionHeadingProps) {
  const isHeroTitle = Heading === "h1";

  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-[65ch]",
        className
      )}
    >
      {eyebrow && (
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
          {eyebrow}
        </p>
      )}
      <Heading
        className={cn(
          "font-display font-bold tracking-[-0.03em] text-ink",
          isHeroTitle
            ? "text-4xl leading-[1.02] sm:text-5xl lg:text-6xl"
            : "text-3xl leading-[1.08] sm:text-4xl"
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "text-base leading-relaxed text-ink-muted sm:text-lg",
            align === "center" ? "mx-auto max-w-[62ch]" : "max-w-[65ch]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
