"use client";

import Link, { LinkProps } from "next/link";
import { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { useMotionSystem } from "@/components/motion/MotionProvider";
import { EXTERNAL_LINK_PROPS, isExternalHref } from "@/lib/utils";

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
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
