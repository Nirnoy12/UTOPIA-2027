"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import { MOTION_TOKENS } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-[60] h-[var(--nav-height)] w-full border-b transition-colors duration-fast",
          scrolled || menuOpen
            ? "border-border bg-bg/95 backdrop-blur-xl"
            : "border-transparent bg-bg/75 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex h-full max-w-container items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <TransitionLink
            href="/"
            className="group flex items-center gap-3 rounded-md focus-visible:outline-accent"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-accent/40 bg-accent-soft font-display text-sm font-bold tracking-tight text-accent transition-transform duration-fast group-hover:scale-105"
            >
              {SITE_CONFIG.shortMark}
            </span>
            <div className="flex flex-col">
              <span className="font-display text-sm font-bold tracking-[0.12em] text-ink sm:text-base">
                {SITE_CONFIG.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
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
                    "relative rounded-pill px-3.5 py-2 text-sm font-medium transition-colors duration-fast",
                    isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-pill"
                      transition={MOTION_TOKENS.springs.spring}
                      className="absolute inset-0 -z-10 rounded-pill border border-border-strong bg-surface-elevated shadow-elev-1"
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

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-border bg-surface text-ink transition-transform active:scale-95 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Staggered Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: MOTION_TOKENS.easings.enter }}
            className="fixed inset-0 z-[55] flex flex-col justify-between bg-bg px-6 pb-8 pt-24 lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {SITE_CONFIG.navItems.map((item, idx) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: idx * MOTION_TOKENS.staggers.navItem,
                      duration: 0.28,
                      ease: MOTION_TOKENS.easings.enter,
                    }}
                  >
                    <TransitionLink
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-md border px-4 py-3.5 font-display text-xl font-semibold tracking-tight transition-colors",
                        isActive
                          ? "border-accent/40 bg-accent-soft text-accent"
                          : "border-transparent text-ink hover:border-border hover:bg-surface"
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-ink-subtle">
                        0{idx + 1}
                      </span>
                    </TransitionLink>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-4 border-t border-border pt-6">
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <span>{SITE_CONFIG.dateLabel} (Tentative)</span>
                <span>Venue: {SITE_CONFIG.venueShort}</span>
              </div>
              <a
                href={SPONSOR_FORM_URL}
                {...EXTERNAL_LINK_PROPS}
                className="flex w-full items-center justify-center gap-2 rounded-pill bg-accent px-5 py-3.5 text-sm font-semibold text-accent-ink shadow-elev-3 active:translate-y-[1px] active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Become a Sponsor
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Thumb-First Bottom Persistent Sponsor Bar */}
      <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
        <div className="flex items-center justify-between gap-2 rounded-pill border border-border-strong bg-surface/95 p-1.5 shadow-elev-3 backdrop-blur-xl">
          <TransitionLink
            href="/sponsors"
            className="flex-1 rounded-pill px-4 py-2.5 text-center text-xs font-medium text-ink transition-colors active:bg-surface-elevated"
          >
            Sponsorship Tiers
          </TransitionLink>
          <a
            href={SPONSOR_FORM_URL}
            {...EXTERNAL_LINK_PROPS}
            className="inline-flex items-center justify-center gap-1.5 rounded-pill bg-accent px-4 py-2.5 text-xs font-semibold text-accent-ink shadow-elev-2 transition-transform active:translate-y-[1px] active:scale-95"
          >
            Become a Sponsor
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </>
  );
}
