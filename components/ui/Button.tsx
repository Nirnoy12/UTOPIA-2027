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
  primary:
    "bg-accent text-accent-ink hover:bg-accent-hover shadow-elev-2 hover:shadow-elev-4 active:shadow-pressed border border-accent font-semibold",
  secondary:
    "bg-surface-elevated text-ink hover:border-border-strong hover:bg-surface shadow-elev-1 hover:shadow-elev-2 active:shadow-pressed border border-border font-medium",
  outline:
    "bg-transparent text-ink border border-border-strong hover:border-accent hover:text-accent shadow-elev-1 active:shadow-pressed font-medium",
  ghost:
    "bg-transparent text-ink-muted hover:text-ink hover:bg-surface-elevated/60 border border-transparent font-medium",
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
    "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill transition-all duration-fast ease-enter active:translate-y-[1px] active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50",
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
