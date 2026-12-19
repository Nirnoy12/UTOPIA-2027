"use client";

import Image from "next/image";
import Link, { type LinkProps } from "next/link";
import {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import gsap from "gsap";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useMotionSystem } from "@/components/MotionSystem";
import { SPONSORS_PATH } from "@/data/site";
import { MOTION_TOKENS, useDeviceTier } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS, isExternalHref } from "@/lib/utils";

// ============================================================================
// 1. TRANSITION LINK & MAGNETIC
// ============================================================================

type TransitionLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> &
  LinkProps & {
    children: ReactNode;
    external?: boolean;
  };

export function TransitionLink({
  href,
  children,
  external: _external,
  onClick,
  prefetch = false,
  ...rest
}: TransitionLinkProps) {
  void _external;
  const { navigateWithTransition } = useMotionSystem();
  const hrefStr = typeof href === "string" ? href : href.pathname || "/";
  const isExternal = isExternalHref(hrefStr);

  if (isExternal) {
    return (
      <a href={hrefStr} {...EXTERNAL_LINK_PROPS} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    navigateWithTransition(hrefStr);
  };

  return (
    <Link href={href} prefetch={prefetch} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function Magnetic({
  children,
  strength = MOTION_TOKENS.distances.magneticPull,
  className,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { isDesktopPointer, prefersReducedMotion, isLowEnd } = useDeviceTier();

  useEffect(() => {
    const el = ref.current;
    if (!el || !isDesktopPointer || prefersReducedMotion || isLowEnd) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

    const onMove = (e: globalThis.MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const offsetX = Number(gsap.getProperty(el, "x")) || 0;
      const offsetY = Number(gsap.getProperty(el, "y")) || 0;
      const restingCenterX = rect.left - offsetX + rect.width / 2;
      const restingCenterY = rect.top - offsetY + rect.height / 2;
      xTo((e.clientX - restingCenterX) * strength);
      yTo((e.clientY - restingCenterY) * strength);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      gsap.set(el, { clearProps: "x,y" });
    };
  }, [isDesktopPointer, prefersReducedMotion, isLowEnd, strength]);

  return (
    <div ref={ref} className={cn("block will-change-transform sm:inline-block", className)}>
      {children}
    </div>
  );
}

// ============================================================================
// 2. BUTTON & BADGE
// ============================================================================

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  className?: string;
  cursorMode?: "link" | "magnetic" | "view";
}

type ButtonAsButton = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    external?: undefined;
  };

type ButtonAsLink = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-accent-ink border border-ink shadow-[3px_3px_0_var(--color-text)] hover:bg-accent-hover hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0_var(--color-text)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-semibold",
  secondary:
    "bg-surface-elevated text-ink border border-ink shadow-[2px_2px_0_var(--color-text)] hover:bg-highlight hover:text-highlight-ink active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none font-semibold",
  outline:
    "bg-transparent text-ink border border-border-strong hover:border-ink hover:bg-surface active:translate-y-[1px] font-medium",
  ghost:
    "bg-transparent text-ink/85 hover:text-ink hover:bg-surface border border-transparent font-medium",
};

const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs tracking-wide",
  md: "h-11 px-5 text-sm",
  lg: "h-13 min-h-[3.25rem] px-7 text-sm sm:text-base",
};

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    magnetic = false,
    className,
    cursorMode = "link",
    ...rest
  } = props;

  const classes = cn(
    "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill transition-all duration-fast ease-enter disabled:pointer-events-none disabled:opacity-50",
    BUTTON_VARIANTS[variant],
    BUTTON_SIZES[size],
    className
  );

  let element: ReactNode;

  if ("href" in props && props.href !== undefined) {
    const { href, external: _external, ...linkRest } = rest as Omit<ButtonAsLink, keyof BaseButtonProps>;
    void _external;
    if (isExternalHref(href)) {
      element = (
        <a href={href} className={classes} data-cursor={cursorMode} {...EXTERNAL_LINK_PROPS} {...linkRest}>
          {children}
        </a>
      );
    } else {
      element = (
        <TransitionLink href={href} className={classes} data-cursor={cursorMode} {...linkRest}>
          {children}
        </TransitionLink>
      );
    }
  } else {
    const buttonRest = rest as Omit<ButtonAsButton, keyof BaseButtonProps>;
    element = (
      <button type={buttonRest.type ?? "button"} className={classes} data-cursor={cursorMode} {...buttonRest}>
        {children}
      </button>
    );
  }

  return magnetic ? <Magnetic className="w-full sm:w-auto">{element}</Magnetic> : element;
}

type BadgeVariant = "neutral" | "accent" | "highlight" | "outline" | "tba";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const BADGE_VARIANTS: Record<BadgeVariant, string> = {
  neutral: "bg-surface text-ink border-border-strong",
  accent: "bg-accent text-accent-ink border-accent",
  highlight: "bg-highlight text-highlight-ink border-ink/80 shadow-[2px_2px_0_var(--color-text)]",
  outline: "bg-transparent text-ink border-border-strong",
  tba: "bg-surface-elevated text-ink border-dashed border-border-strong",
};

export function Badge({ children, variant = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]",
        BADGE_VARIANTS[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

// ============================================================================
// 3. CARD, SECTION HEADING, IMAGE WITH TEXT, TBA
// ============================================================================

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

export type ImageTextVariant = "overlay" | "box" | "blur" | "floorFade" | "scrim";

interface ImageWithTextProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  variant?: ImageTextVariant;
  sizes?: string;
  priority?: boolean;
  aspectClassName?: string;
  className?: string;
  imageClassName?: string;
  children: ReactNode;
}

export function ImageWithText({
  src,
  alt,
  width,
  height,
  variant = "floorFade",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  aspectClassName = "aspect-[16/10]",
  className,
  imageClassName,
  children,
}: ImageWithTextProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-lg border border-border bg-surface shadow-elev-2",
        aspectClassName,
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-transform duration-slow ease-enter group-hover:scale-[1.03]",
          imageClassName
        )}
      />

      {variant === "overlay" && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-bg/65" />
      )}

      {variant === "floorFade" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/55 to-transparent"
        />
      )}

      {variant === "scrim" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 35% 75%, hsla(20, 18%, 10%, 0.78) 0%, hsla(20, 18%, 10%, 0.44) 55%, hsla(20, 18%, 10%, 0.14) 100%)",
          }}
        />
      )}

      <div
        className={cn(
          "relative z-10 flex h-full flex-col justify-end p-5 sm:p-6",
          variant === "overlay" && "justify-center",
          variant === "box" && "justify-end p-4 sm:p-5",
          variant === "blur" && "justify-end p-4 sm:p-5"
        )}
      >
        {variant === "box" ? (
          <div className="rounded-md border border-border-strong bg-bg/92 p-4 shadow-elev-2">
            {children}
          </div>
        ) : variant === "blur" ? (
          <div className="rounded-md border border-border-strong bg-bg/80 p-4 shadow-elev-2 backdrop-blur-md">
            {children}
          </div>
        ) : variant === "scrim" ? (
          <div className="text-ink-inverted [text-shadow:0_2px_10px_hsla(20,18%,8%,0.55)]">
            {children}
          </div>
        ) : (
          <div>{children}</div>
        )}
      </div>
    </div>
  );
}

interface TBAProps {
  title?: string;
  description?: string;
  badgeText?: string;
  showSponsorCta?: boolean;
  className?: string;
}

export function TBA({
  title = "Details Announcing Soon",
  description = "We are locking in the 2027 edition specifics. Check back soon or partner early to shape this stage.",
  badgeText = "TBA — 2027 Edition",
  showSponsorCta = false,
  className,
}: TBAProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border border-dashed border-border-strong bg-surface/80 p-6 sm:p-8",
        className
      )}
    >
      <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <div className="space-y-2.5">
          <Badge variant="tba">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            {badgeText}
          </Badge>
          <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
            {title}
          </h3>
          <p className="max-w-xl text-sm leading-relaxed text-ink-muted">{description}</p>
        </div>

        {showSponsorCta && (
          <Button href={SPONSORS_PATH} variant="outline" size="sm" className="shrink-0">
            Become a Sponsor
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  );
}
