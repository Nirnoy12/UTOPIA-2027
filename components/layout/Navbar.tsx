"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { FestivalSeal } from "@/components/motifs/FestivalMotifs";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import { MOTION_TOKENS } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolledPastHero(window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-[60] h-[var(--nav-height)] w-full border-b border-ink/20 bg-bg">
        <div className="mx-auto flex h-full max-w-container items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Heritage Press Wordmark */}
          <TransitionLink
            href="/"
            className="group flex min-w-0 items-center gap-2.5 rounded-sm focus-visible:outline-accent"
          >
            <FestivalSeal
              label={SITE_CONFIG.shortMark}
              className="h-9 w-9 shrink-0 transition-transform duration-fast group-hover:rotate-6 sm:h-10 sm:w-10"
            />
            <div className="flex min-w-0 flex-col">
              <span className="truncate font-display text-sm font-bold tracking-[-0.02em] text-ink sm:text-lg">
                {SITE_CONFIG.name}
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.11em] text-ink-muted sm:hidden">
                20 Jan 2027 • Tentative
              </span>
              <span className="hidden text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted sm:inline">
                {SITE_CONFIG.dateLabel} • Tentative
              </span>
            </div>
          </TransitionLink>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            {SITE_CONFIG.navItems.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

              return (
                <TransitionLink
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-pill px-3.5 py-1.5 text-sm font-medium transition-colors duration-fast",
                    isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-pill"
                      transition={MOTION_TOKENS.springs.spring}
                      className="absolute inset-0 -z-10 rounded-pill border border-ink bg-highlight shadow-[2px_2px_0_var(--color-text)]"
                    />
                  )}
                  {item.label}
                </TransitionLink>
              );
            })}
          </nav>

          {/* Desktop Persistent Sponsor CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <Button
              href={SPONSOR_FORM_URL}
              external
              variant="primary"
              size="sm"
              magnetic
              cursorMode="magnetic"
            >
              Become a Sponsor
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-fast group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Button>
          </div>

          {/* Mobile Controls: Persistent Sponsor Pill + Hamburger */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <a
              href={SPONSOR_FORM_URL}
              {...EXTERNAL_LINK_PROPS}
              className="inline-flex h-9 items-center gap-1 rounded-pill border border-ink bg-accent px-3 text-[11px] font-semibold text-accent-ink shadow-[2px_2px_0_var(--color-text)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
            >
              Sponsor
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-pill border border-ink bg-surface-elevated text-ink shadow-[2px_2px_0_var(--color-text)] transition-transform active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Cotton Paper Drawer (Self-Contained Header + Close Button) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: MOTION_TOKENS.easings.enter }}
            className="fixed inset-0 z-[72] flex flex-col justify-between overflow-y-auto bg-bg px-6 pb-8 pt-4 lg:hidden"
          >
            <div>
              {/* Drawer Internal Header — guarantees X button stays visible at any scroll position */}
              <div className="flex h-14 items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2.5">
                  <FestivalSeal label={SITE_CONFIG.shortMark} className="h-9 w-9" />
                  <span className="font-display text-base font-bold text-ink">
                    {SITE_CONFIG.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-pill border border-ink bg-surface-elevated text-ink shadow-[2px_2px_0_var(--color-text)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav aria-label="Mobile Navigation" className="mt-5 flex flex-col gap-2">
                {SITE_CONFIG.navItems.map((item, idx) => {
                  const isActive =
                    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: idx * MOTION_TOKENS.staggers.navItem,
                        duration: 0.24,
                        ease: MOTION_TOKENS.easings.enter,
                      }}
                    >
                      <TransitionLink
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-md border px-4 py-3 font-display text-xl font-bold tracking-tight transition-colors",
                          isActive
                            ? "border-ink bg-highlight text-highlight-ink shadow-[3px_3px_0_var(--color-text)]"
                            : "border-border text-ink hover:border-ink hover:bg-surface"
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="font-sans text-xs font-semibold text-ink-muted">
                          0{idx + 1}
                        </span>
                      </TransitionLink>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            <div className="mt-6 space-y-4 border-t border-border-strong pt-5">
              <div className="flex items-center justify-between text-xs font-medium text-ink-muted">
                <span>{SITE_CONFIG.dateLabel} (Tentative)</span>
                <span>Venue: {SITE_CONFIG.venueShort}</span>
              </div>
              <a
                href={SPONSOR_FORM_URL}
                {...EXTERNAL_LINK_PROPS}
                className="flex w-full items-center justify-center gap-2 rounded-pill border border-ink bg-accent px-5 py-3.5 text-sm font-semibold text-accent-ink shadow-[3px_3px_0_var(--color-text)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                Become a Sponsor
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Thumb-First Bottom Sponsor Bar (surfaces once scrolled past fold so y=0 stays un-sliced) */}
      <AnimatePresence>
        {scrolledPastHero && !menuOpen && (
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.22, ease: MOTION_TOKENS.easings.enter }}
            className="fixed inset-x-3 bottom-3 z-40 lg:hidden"
          >
            <div className="flex items-center justify-between gap-2 rounded-pill border border-ink bg-surface-elevated p-1.5 shadow-[3px_3px_0_var(--color-text)]">
              <TransitionLink
                href="/sponsors"
                className="flex-1 rounded-pill px-4 py-2.5 text-center text-xs font-semibold text-ink transition-colors active:bg-surface"
              >
                Explore Sponsors
              </TransitionLink>
              <a
                href={SPONSOR_FORM_URL}
                {...EXTERNAL_LINK_PROPS}
                className="inline-flex items-center justify-center gap-1.5 rounded-pill border border-ink bg-accent px-4 py-2.5 text-xs font-semibold text-accent-ink shadow-[2px_2px_0_var(--color-text)] transition-transform active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
              >
                Become a Sponsor
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
