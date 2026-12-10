"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useMotionSystem } from "@/components/motion/MotionProvider";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import { MOTION_TOKENS, useBeatClock } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

function EqualizerIndicator({ enabled, isSam }: { enabled: boolean; isSam: boolean }) {
  return (
    <span aria-hidden="true" className="inline-flex h-3.5 items-end gap-[2.5px]">
      {[0.45, 0.9, 0.6, 0.8].map((h, i) => (
        <span
          key={i}
          className={cn(
            "w-[2px] rounded-full transition-all duration-300",
            enabled
              ? cn("eq-bar bg-highlight", isSam && "bg-accent")
              : "h-[3px] bg-[#fcf6ea]/45"
          )}
          style={
            enabled
              ? {
                  height: `${Math.round(h * 12)}px`,
                  animationDelay: `${i * 0.14}s`,
                }
              : undefined
          }
        />
      ))}
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { soundEnabled, toggleSound } = useMotionSystem();
  const beatSnapshot = useBeatClock("accent");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolledPastHero(y > 260);
      if (y > 420 && y > lastScrollY.current + 12) {
        setCondensed(true);
      } else if (y < lastScrollY.current - 8 || y < 180) {
        setCondensed(false);
      }
      lastScrollY.current = y;
    };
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
      <header className="pointer-events-none fixed inset-x-0 top-3 z-[60] flex justify-center px-3 sm:px-5">
        <div
          className={cn(
            "pointer-events-auto flex w-full max-w-[1340px] items-center justify-between gap-2.5 rounded-full border border-[#fcf6ea]/15 bg-[#080a12]/80 px-3.5 text-[#fcf6ea] shadow-[0_18px_46px_rgba(0,0,0,0.42)] backdrop-blur-xl transition-all duration-300 sm:px-5",
            condensed ? "h-12 scale-[0.985]" : "h-14 sm:h-[60px]"
          )}
        >
          {/* Unified Brand Logo Slot */}
          <TransitionLink
            href="/"
            className="group flex min-w-0 items-center rounded-sm focus-visible:outline-highlight"
          >
            <Logo
              variant="compact"
              surface="ink"
              subtitle="20 Jan 2027 (TBD)"
              className="min-w-0"
            />
          </TransitionLink>

          {/* Desktop Navigation Pills */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-0.5 lg:flex">
            {SITE_CONFIG.navItems.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

              return (
                <TransitionLink
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3 py-1.5 text-[13px] font-medium tracking-wide transition-colors duration-fast xl:px-3.5",
                    isActive
                      ? "text-[#07090f]"
                      : "text-[#fcf6ea]/75 hover:text-[#fcf6ea]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-pill"
                      transition={MOTION_TOKENS.springs.spring}
                      className="absolute inset-0 -z-10 rounded-full bg-[#fcf6ea]"
                    />
                  )}
                  {item.label}
                </TransitionLink>
              );
            })}
          </nav>

          {/* Desktop Sound Equalizer + Persistent Sponsor CTA */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => void toggleSound()}
              aria-pressed={soundEnabled}
              aria-label={
                soundEnabled ? "Sound On, click to mute audio" : "Sound Off, click to enable audio"
              }
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-[11px] font-medium transition-colors",
                soundEnabled
                  ? "border-highlight/60 bg-highlight/15 text-highlight"
                  : "border-[#fcf6ea]/20 bg-[#fcf6ea]/5 text-[#fcf6ea]/75 hover:border-[#fcf6ea]/40 hover:text-[#fcf6ea]"
              )}
            >
              <EqualizerIndicator enabled={soundEnabled} isSam={beatSnapshot.isSam} />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
                {soundEnabled ? "Sound On" : "Sound"}
              </span>
            </button>

            <Button
              href={SPONSOR_FORM_URL}
              external
              variant="primary"
              size="sm"
              magnetic
              cursorMode="magnetic"
              className="!rounded-full !border-[#fcf6ea]/25 !bg-accent !px-4 !text-[#fcf6ea] !shadow-none hover:!bg-highlight hover:!text-[#07090f]"
            >
              Become a Sponsor
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-fast group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Button>
          </div>

          {/* Mobile Controls */}
          <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
            <button
              type="button"
              onClick={() => void toggleSound()}
              aria-pressed={soundEnabled}
              aria-label={
                soundEnabled ? "Sound On, click to mute audio" : "Sound Off, click to enable audio"
              }
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors",
                soundEnabled
                  ? "border-highlight/60 bg-highlight/15 text-highlight"
                  : "border-[#fcf6ea]/20 bg-[#fcf6ea]/5 text-[#fcf6ea]"
              )}
            >
              <EqualizerIndicator enabled={soundEnabled} isSam={beatSnapshot.isSam} />
            </button>
            <a
              href={SPONSOR_FORM_URL}
              {...EXTERNAL_LINK_PROPS}
              className="inline-flex h-9 items-center gap-1 rounded-full bg-accent px-3.5 text-[11px] font-semibold text-[#fcf6ea] transition-transform active:scale-95"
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#fcf6ea]/20 bg-[#fcf6ea]/10 text-[#fcf6ea] transition-transform active:scale-95"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Exhibition Room Directory Drawer */}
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
            className="fixed inset-0 z-[72] flex flex-col justify-between overflow-y-auto bg-[#07090f] px-6 pb-8 pt-5 text-[#fcf6ea] lg:hidden"
          >
            <div>
              <div className="flex h-14 items-center justify-between border-b border-[#fcf6ea]/15 pb-3">
                <Logo variant="compact" surface="ink" />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 text-[#fcf6ea] active:scale-95"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.26em] text-highlight">
                Select Exhibition Room
              </p>

              <nav aria-label="Mobile Navigation" className="mt-3 flex flex-col gap-2">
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
                        duration: 0.25,
                        ease: MOTION_TOKENS.easings.enter,
                      }}
                    >
                      <TransitionLink
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-xl border px-4 py-3 font-display text-xl font-bold tracking-tight transition-colors",
                          isActive
                            ? "border-highlight bg-[#fcf6ea] text-[#07090f]"
                            : "border-[#fcf6ea]/15 bg-[#fcf6ea]/[0.03] text-[#fcf6ea] hover:border-highlight/50"
                        )}
                      >
                        <span>{item.label}</span>
                        <span
                          className={cn(
                            "font-mono text-xs",
                            isActive ? "text-[#07090f]/70" : "text-[#fcf6ea]/50"
                          )}
                        >
                          0{idx + 1}
                        </span>
                      </TransitionLink>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            <div className="mt-6 space-y-4 border-t border-[#fcf6ea]/15 pt-5">
              <div className="flex items-center justify-between text-xs font-medium text-[#fcf6ea]/70">
                <span>{SITE_CONFIG.dateLabel} (Tentative)</span>
                <span>Venue: {SITE_CONFIG.venueShort}</span>
              </div>
              <a
                href={SPONSOR_FORM_URL}
                {...EXTERNAL_LINK_PROPS}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-semibold text-[#fcf6ea] transition-transform active:scale-95"
              >
                Become a Sponsor
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Persistent Bottom Floating Sponsor Capsule */}
      <AnimatePresence>
        {scrolledPastHero && !menuOpen && (
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.22, ease: MOTION_TOKENS.easings.enter }}
            className="fixed inset-x-3 bottom-3 z-40 lg:hidden"
          >
            <div className="flex items-center justify-between gap-2 rounded-full border border-[#fcf6ea]/15 bg-[#090c14]/90 p-1.5 text-[#fcf6ea] shadow-[0_14px_34px_rgba(0,0,0,0.5)] backdrop-blur-xl">
              <TransitionLink
                href="/sponsors"
                className="flex-1 rounded-full px-4 py-2.5 text-center text-xs font-semibold text-[#fcf6ea]/85 transition-colors hover:text-[#fcf6ea]"
              >
                Explore Sponsors
              </TransitionLink>
              <a
                href={SPONSOR_FORM_URL}
                {...EXTERNAL_LINK_PROPS}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-xs font-semibold text-[#fcf6ea] transition-transform active:scale-95"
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
