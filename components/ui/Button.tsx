"use client";

import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Magnetic } from "@/components/ui/Magnetic";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  className?: string;
  cursorMode?: "link" | "magnetic" | "view";
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    external?: undefined;
  };

type ButtonAsLink = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  // Woodcut ink-offset stamp feel: lifts lightly on hover, presses flush into paper on active
  primary:
    "bg-accent text-accent-ink border border-ink shadow-[3px_3px_0_var(--color-text)] hover:bg-accent-hover hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0_var(--color-text)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-semibold",
  secondary:
    "bg-surface-elevated text-ink border border-ink shadow-[2px_2px_0_var(--color-text)] hover:bg-highlight hover:text-highlight-ink active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-none font-semibold",
  outline:
    "bg-transparent text-ink border border-border-strong hover:border-ink hover:bg-surface active:translate-y-[1px] font-medium",
  ghost:
    "bg-transparent text-ink-muted hover:text-ink hover:bg-surface border border-transparent font-medium",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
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
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  let element: ReactNode;

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...linkRest } = rest as Omit<ButtonAsLink, keyof BaseProps>;
    const isExternal =
      external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");

    if (isExternal) {
      element = (
        <a
          href={href}
          className={classes}
          data-cursor={cursorMode}
          {...EXTERNAL_LINK_PROPS}
          {...linkRest}
        >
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
    const buttonRest = rest as Omit<ButtonAsButton, keyof BaseProps>;
    element = (
      <button type={buttonRest.type ?? "button"} className={classes} data-cursor={cursorMode} {...buttonRest}>
        {children}
      </button>
    );
  }

  return magnetic ? <Magnetic className="w-full sm:w-auto">{element}</Magnetic> : element;
}
