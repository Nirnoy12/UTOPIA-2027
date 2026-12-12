"use client";

import Link, { LinkProps } from "next/link";
import { AnchorHTMLAttributes, ReactNode } from "react";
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
  ...rest
}: TransitionLinkProps) {
  void _external;
  const hrefStr = typeof href === "string" ? href : href.pathname || "/";

  if (isExternalHref(hrefStr)) {
    return (
      <a href={hrefStr} {...EXTERNAL_LINK_PROPS} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
