"use client";

import Image from "next/image";
import { useSkin } from "@/components/skins/SkinProvider";
import { BRAND_ASSETS } from "@/data/brand";
import { cn } from "@/lib/utils";

export type LogoVariant = "lockup" | "wordmark" | "compact" | "monogram";
export type LogoSurface = "paper" | "ink" | "accent";

interface LogoProps {
  variant?: LogoVariant;
  surface?: LogoSurface;
  subtitle?: string;
  showPlaceholderTag?: boolean;
  className?: string;
}

/**
 * Unified <Logo /> placeholder slot backed strictly by BRAND_ASSETS (/data/brand.ts).
 * Uses semantic inline DOM text (no aria-label on bare <span> elements) for 100% ARIA compliance.
 */
export function Logo({
  variant = "lockup",
  surface = "paper",
  subtitle,
  showPlaceholderTag = false,
  className,
}: LogoProps) {
  const { skin } = useSkin();
  const Crest = skin.motifs.Crest;

  const isInkSurface = surface === "ink";
  const isAccentSurface = surface === "accent";

  const primaryTextColor = isInkSurface
    ? "text-[#F7F1E8]"
    : isAccentSurface
      ? "text-accent-ink"
      : "text-ink";

  const mutedTextColor = isInkSurface
    ? "text-[#F7F1E8]/75"
    : isAccentSurface
      ? "text-accent-ink opacity-85"
      : "text-ink-muted";

  if (BRAND_ASSETS.isFinalLogo) {
    const src =
      variant === "monogram"
        ? isInkSurface
          ? BRAND_ASSETS.assets.markMonoSvg
          : BRAND_ASSETS.assets.markColorSvg
        : isInkSurface
          ? BRAND_ASSETS.assets.logoMonoLightSvg
          : BRAND_ASSETS.assets.logoColorSvg;

    return (
      <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
        <Image
          src={src}
          alt={`${BRAND_ASSETS.wordmarkPrimary} ${BRAND_ASSETS.wordmarkYear}`}
          width={variant === "monogram" ? 40 : 148}
          height={40}
          className="h-9 w-auto object-contain"
          priority={variant !== "compact"}
        />
      </span>
    );
  }

  if (variant === "monogram") {
    return (
      <span
        title={BRAND_ASSETS.placeholderAriaLabel}
        className={cn(
          "relative inline-flex items-center justify-center rounded-sm border px-2 py-1 font-display text-sm font-extrabold tracking-[-0.04em]",
          isInkSurface
            ? "border-ink-inverted/40 bg-ink-inverted/10 text-ink-inverted"
            : "border-ink bg-surface-elevated text-ink",
          className
        )}
        style={{ minWidth: BRAND_ASSETS.minWidthPx.monogram }}
      >
        <span aria-hidden="true">{BRAND_ASSETS.monogramText}</span>
        <span className="sr-only">{BRAND_ASSETS.placeholderAriaLabel}</span>
      </span>
    );
  }

  if (variant === "wordmark") {
    return (
      <span
        title={BRAND_ASSETS.placeholderAriaLabel}
        className={cn("inline-flex items-baseline gap-1.5 select-none", className)}
      >
        <span className={cn("font-display font-extrabold tracking-[-0.04em]", primaryTextColor)}>
          {BRAND_ASSETS.wordmarkPrimary}
        </span>
        <span className="font-display font-extrabold tracking-[-0.04em] text-accent">
          {BRAND_ASSETS.wordmarkYear}
        </span>
      </span>
    );
  }

  return (
    <span
      title={BRAND_ASSETS.placeholderAriaLabel}
      className={cn("inline-flex min-w-0 items-center gap-2.5 select-none", className)}
    >
      <Crest
        label={BRAND_ASSETS.monogramText}
        className={cn(
          "shrink-0 transition-transform duration-fast group-hover:rotate-6",
          variant === "compact" ? "h-8 w-8 sm:h-9 sm:w-9" : "h-9 w-9 sm:h-10 sm:w-10",
          primaryTextColor
        )}
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            "truncate font-display font-bold tracking-[-0.02em]",
            variant === "compact" ? "text-sm sm:text-base" : "text-base sm:text-lg",
            primaryTextColor
          )}
        >
          {BRAND_ASSETS.wordmarkPrimary}{" "}
          <span className={isAccentSurface ? "text-accent-ink" : "text-accent"}>
            {BRAND_ASSETS.wordmarkYear}
          </span>
        </span>
        {subtitle && (
          <span className={cn("mt-0.5 truncate text-[10px] font-medium uppercase tracking-[0.11em]", mutedTextColor)}>
            {subtitle}
          </span>
        )}
        {showPlaceholderTag && (
          <span className={cn("mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em]", mutedTextColor)}>
            {BRAND_ASSETS.placeholderNotice}
          </span>
        )}
      </span>
    </span>
  );
}
