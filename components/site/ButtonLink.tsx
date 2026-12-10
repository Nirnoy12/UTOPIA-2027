import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "ghost" | "dark";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  external?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-ember text-on-ember hover:bg-foreground",
  dark: "bg-background text-foreground hover:bg-foreground hover:text-on-ember",
  ghost: "border border-foreground/25 text-foreground hover:border-jade hover:text-jade",
};

function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-px">
      <path d="M3 13L13 3M6 3h7v7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

export function ButtonLink({ href, children, variant = "primary", external = false, className }: ButtonLinkProps) {
  const classes = cn(
    "group inline-flex items-center gap-3 rounded-full px-6 py-3.5 font-body text-sm font-semibold uppercase tracking-[0.14em] transition-colors duration-500",
    VARIANT_CLASSES[variant],
    className,
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" data-cursor="action" className={classes}>
        {children}
        <Arrow />
      </a>
    );
  }

  return (
    <Link href={href} data-cursor="action" className={classes}>
      {children}
      <Arrow />
    </Link>
  );
}
