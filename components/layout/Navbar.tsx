"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useMotionSystem } from "@/components/motion/MotionProvider";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import { MOTION_TOKENS, useBeatClock } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

const DARK_TOP_ROUTES = ["/", "/about", "/sponsors", "/schedule"];

function EqualizerIndicator({
  enabled,
  isSam,
  lightSurface,
}: {
  enabled: boolean;
  isSam: boolean;
  lightSurface?: boolean;
}) {
  return (
    <span aria-hidden="true" className="inline-flex h-3.5 items-end gap-[2.5px]">
      {[0.45, 0.9, 0.6, 0.8].map((h, i) => (
        <span
          key={i}
          className={cn(
            "w-[2px] rounded-full transition-all duration-300",
            enabled
              ? cn("eq-bar bg-highlight", isSam && "bg-accent")
              : lightSurface
                ? "h-[3px] bg-[#141414]/45"
                : "h-[3px] bg-[#F5F4F0]/45"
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
  const [scrolled, setScrolled] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  const isDarkHeroRoute = DARK_TOP_ROUTES.some((r) =>
    r === "/" ? pathname === "/" : pathname.startsWith(r)
  );
  const useLightTopBar = !scrolled && !isDarkHeroRoute;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 140);
      setScrolledPastHero(y > 260);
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
      <header
        className={cn(
          "pointer-events-none fixed inset-x-0 top-0 z-[60] transition-colors duration-300",
          !scrolled &&
            (useLightTopBar
              ? "border-b border-[#141414]/10 bg-bg/80 backdrop-blur-md"
              : "bg-gradient-to-b from-[#0B0B0C]/65 to-transparent")
        )}
      >
        <div className="mx-auto flex h-[var(--nav-height)] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-10">
          {/* Left Wordmark — adapts cleanly across dark hero, light pages, and scrolled floating mode */}
          <TransitionLink
            href="/"
            className={cn(
              "pointer-events-auto group flex min-w-0 items-center rounded-full transition-all duration-300",
              scrolled
                ? "border border-[#F5F4F0]/15 bg-[#0B0B0C]/85 px-3.5 py-1.5 text-[#F5F4F0] shadow-[0_10px_28px_rgba(0,0,0,0.28)] backdrop-blur-xl"
                : "py-1"
            )}
          >
            <Logo
              variant="compact"
              surface={useLightTopBar ? "paper" : "ink"}
              subtitle="20 Jan 2027 (TBD)"
              className="min-w-0"
            />
          </TransitionLink>

          {/* Center Inline Nav (Visible cleanly at top, collapses on scroll like pda.archi) */}
          <AnimatePresence initial={false}>
            {!scrolled && (
              <motion.nav
                key="inline-desktop-nav"
                aria-label="Primary Navigation"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: MOTION_TOKENS.easings.enter }}
                className="pointer-events-auto hidden items-center gap-0.5 lg:flex"
              >
                {SITE_CONFIG.navItems.map((item) => {
                  const isActive =
                    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

                  return (
                    <TransitionLink
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "relative rounded-full px-3 py-1.5 text-[13px] font-medium tracking-wide transition-colors duration-fast xl:px-3.5",
                        useLightTopBar
                          ? isActive
                            ? "text-[#F5F4F0]"
                            : "text-[#141414]/75 hover:text-[#141414]"
                          : isActive
                            ? "text-[#0B0B0C]"
                            : "text-[#F5F4F0]/80 hover:text-[#F5F4F0]"
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="desktop-nav-pill"
                          transition={MOTION_TOKENS.springs.spring}
                          className={cn(
                            "absolute inset-0 -z-10 rounded-full",
                            useLightTopBar ? "bg-[#141414]" : "bg-[#F5F4F0]"
                          )}
                        />
                      )}
                      {item.label}
                    </TransitionLink>
                  );
                })}
              </motion.nav>
            )}
          </AnimatePresence>

          {/* Right Pill Cluster (Sound + Sponsor Pill + Circular = Drawer Trigger) */}
          <div className="pointer-events-auto flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => void toggleSound()}
              aria-pressed={soundEnabled}
              aria-label={
                soundEnabled ? "Sound On, click to mute audio" : "Sound Off, click to enable audio"
              }
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-full border px-3 text-[11px] font-medium backdrop-blur-xl transition-all sm:px-3.5",
                soundEnabled
                  ? "border-highlight/60 bg-[#0B0B0C]/85 text-highlight"
                  : useLightTopBar
                    ? "border-[#141414]/20 bg-[#F5F4F0]/85 text-[#141414]/80 hover:border-[#141414]"
                    : "border-[#F5F4F0]/20 bg-[#0B0B0C]/65 text-[#F5F4F0]/85 hover:border-[#F5F4F0]/50"
              )}
            >
              <EqualizerIndicator
                enabled={soundEnabled}
                isSam={beatSnapshot.isSam}
                lightSurface={useLightTopBar && !soundEnabled}
              />
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] sm:inline">
                {soundEnabled ? "On" : "Sound"}
              </span>
            </button>

            <a
              href={SPONSOR_FORM_URL}
              {...EXTERNAL_LINK_PROPS}
              data-cursor="magnetic"
              className={cn(
                "inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-all duration-fast active:scale-95 sm:h-10 sm:px-5",
                scrolled
                  ? "border border-[#F5F4F0]/15 bg-[#0B0B0C]/90 text-[#F5F4F0] shadow-[0_10px_28px_rgba(0,0,0,0.28)] backdrop-blur-xl hover:bg-highlight hover:text-[#0B0B0C]"
                  : useLightTopBar
                    ? "bg-[#141414] text-[#F5F4F0] hover:bg-accent"
                    : "bg-[#F5F4F0] text-[#0B0B0C] hover:bg-highlight"
              )}
            >
              <span className="hidden sm:inline">Become a Sponsor</span>
              <span className="sm:hidden">Sponsor</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {/* Circular "=" Menu Trigger (Visible always on mobile, surfaces on desktop scroll like pda.archi) */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="site-directory-drawer"
              className={cn(
                "inline-flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-full border backdrop-blur-xl transition-all active:scale-95 sm:h-10 sm:w-10",
                scrolled
                  ? "border-[#F5F4F0]/20 bg-[#F5F4F0] text-[#0B0B0C] shadow-[0_10px_28px_rgba(0,0,0,0.25)] hover:bg-highlight"
                  : useLightTopBar
                    ? "border-[#141414]/20 bg-[#F5F4F0]/90 text-[#141414] lg:hidden"
                    : "border-[#F5F4F0]/25 bg-[#0B0B0C]/65 text-[#F5F4F0] lg:hidden"
              )}
            >
              {menuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <>
                  <span className="h-[1.5px] w-4 rounded-full bg-current" />
                  <span className="h-[1.5px] w-4 rounded-full bg-current" />
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Directory Drawer (Desktop & Mobile) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="site-directory-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site Directory Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: MOTION_TOKENS.easings.enter }}
            className="fixed inset-0 z-[72] flex flex-col justify-between overflow-y-auto bg-[#0B0B0C] px-5 pb-8 pt-5 text-[#F5F4F0] sm:px-10"
          >
            <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between border-b border-[#F5F4F0]/15 pb-4">
              <Logo variant="compact" surface="ink" />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F4F0]/25 bg-[#F5F4F0]/10 text-[#F5F4F0] transition-colors hover:bg-[#F5F4F0] hover:text-[#0B0B0C]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mx-auto my-8 grid w-full max-w-[1400px] gap-10 lg:grid-cols-12 lg:items-end">
              <nav aria-label="Full Site Navigation" className="lg:col-span-8">
                <ul className="divide-y divide-[#F5F4F0]/15 border-y border-[#F5F4F0]/15">
                  {SITE_CONFIG.navItems.map((item, idx) => {
                    const isActive =
                      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

                    return (
                      <motion.li
                        key={item.href}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: idx * 0.035,
                          duration: 0.24,
                          ease: MOTION_TOKENS.easings.enter,
                        }}
                      >
                        <TransitionLink
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className={cn(
                            "group flex items-center justify-between py-3 transition-colors sm:py-3.5",
                            isActive
                              ? "text-highlight"
                              : "text-[#F5F4F0]/85 hover:text-[#F5F4F0]"
                          )}
                        >
                          <span className="font-display text-2xl font-bold tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-4xl">
                            {item.label}
                          </span>
                          <span className="font-mono text-xs text-[#F5F4F0]/50">
                            0{idx + 1}
                          </span>
                        </TransitionLink>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <div className="space-y-6 lg:col-span-4 lg:pl-8">
                <div className="space-y-1 text-sm text-[#F5F4F0]/75">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-highlight">
                    Festival Desk
                  </p>
                  <p className="pt-1 font-medium text-[#F5F4F0]">{SITE_CONFIG.hostInstitute}</p>
                  <p>{SITE_CONFIG.dateLabel} (Tentative)</p>
                  <p>{SITE_CONFIG.contactEmail}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {SITE_CONFIG.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      {...EXTERNAL_LINK_PROPS}
                      className="inline-flex items-center gap-1 rounded-full border border-[#F5F4F0]/20 px-3 py-1 text-xs text-[#F5F4F0]/80 hover:border-[#F5F4F0]"
                    >
                      {s.label}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>

                <a
                  href={SPONSOR_FORM_URL}
                  {...EXTERNAL_LINK_PROPS}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F5F4F0] px-6 py-3.5 text-sm font-semibold text-[#0B0B0C] transition-colors hover:bg-highlight"
                >
                  Become a Sponsor
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-2 border-t border-[#F5F4F0]/15 pt-4 text-xs text-[#F5F4F0]/55">
              <span>{SITE_CONFIG.name}</span>
              <span>Venue: {SITE_CONFIG.venueShort}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Persistent Sponsor Capsule */}
      <AnimatePresence>
        {scrolledPastHero && !menuOpen && (
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.22, ease: MOTION_TOKENS.easings.enter }}
            className="fixed inset-x-3 bottom-3 z-40 lg:hidden"
          >
            <div className="flex items-center justify-between gap-2 rounded-full border border-[#F5F4F0]/15 bg-[#0B0B0C]/90 p-1.5 text-[#F5F4F0] shadow-[0_14px_34px_rgba(0,0,0,0.5)] backdrop-blur-xl">
              <TransitionLink
                href="/sponsors"
                className="flex-1 rounded-full px-4 py-2.5 text-center text-xs font-semibold text-[#F5F4F0]/85 transition-colors hover:text-[#F5F4F0]"
              >
                Explore Sponsors
              </TransitionLink>
              <a
                href={SPONSOR_FORM_URL}
                {...EXTERNAL_LINK_PROPS}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-xs font-semibold text-[#F5F4F0] transition-transform active:scale-95"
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
