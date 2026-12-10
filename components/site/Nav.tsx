"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/site/ButtonLink";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";
import { cn } from "@/lib/utils";

function isActivePath(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={cn(
            "flex items-center justify-between px-6 py-5 transition-colors duration-500 md:px-10",
            scrolled && !open && "bg-night/80 backdrop-blur-md",
          )}
        >
          <Link href="/" data-cursor="action" aria-label="UTOPIA 2027 home" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-ember font-display text-[11px] text-ember">
              {SITE_CONFIG.shortMark}
            </span>
            <span className="font-display text-sm uppercase tracking-[0.2em]">
              UTOPIA <span className="text-ember">2027</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <ButtonLink href={ENV.sponsorFormUrl} external variant="ghost" className="hidden py-2.5 md:inline-flex">
              Sponsor
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="site-menu"
              data-cursor="action"
              className="flex items-center gap-3 rounded-full border border-bone/25 px-5 py-3 font-body text-sm uppercase tracking-[0.14em] transition-colors duration-500 hover:border-ember"
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span aria-hidden className="flex flex-col gap-[5px]">
                <span className={cn("h-px w-5 bg-bone transition-transform duration-500", open && "translate-y-[3px] rotate-45")} />
                <span className={cn("h-px w-5 bg-bone transition-transform duration-500", open && "-translate-y-[3px] -rotate-45")} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="site-menu"
            aria-label="Site"
            data-lenis-prevent
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-night px-6 pb-10 pt-28 md:px-10"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="flex flex-col">
              {SITE_CONFIG.navItems.map((item, index) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <motion.li
                    key={item.href}
                    initial={{ y: 90, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.25 + index * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden border-b border-bone/10"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      data-cursor="action"
                      aria-current={active ? "page" : undefined}
                      className="group flex items-baseline justify-between py-3"
                    >
                      <span
                        className={cn(
                          "font-display text-[clamp(2rem,6vw,4.5rem)] uppercase leading-none transition-colors duration-500 group-hover:text-ember",
                          active && "text-ember",
                        )}
                      >
                        {item.label}
                      </span>
                      <span className="font-body text-xs tracking-[0.2em] text-bone/50">0{index + 1}</span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
            <div className="mt-10 flex flex-col gap-2 font-body text-sm text-bone/60">
              <span>29–30 January 2027 (Tentative)</span>
              <span>{SITE_CONFIG.venue}</span>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
