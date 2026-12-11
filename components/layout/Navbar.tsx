"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useMotionSystem } from "@/components/motion/MotionProvider";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import { MOTION_TOKENS, useBeatClock } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

const DARK_TOP_ROUTES = ["/", "/about", "/sponsors", "/schedule", "/gallery"];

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
                : "h-[3px] bg-[#F5F4F0]/55"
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
  const [scrolled, setScrolled] = useState(false);
  const mobileNavRef = useRef<HTMLElement>(null);

  const isDarkHeroRoute = DARK_TOP_ROUTES.some((r) =>
    r === "/" ? pathname === "/" : pathname.startsWith(r)
  );
  // Keep strong contrast everywhere: light bar on light routes, dark glass bar on dark/gallery routes & when scrolled on dark
  const useLightTopBar = !isDarkHeroRoute;

  useEffect(() => {
    const navEl = mobileNavRef.current;
    if (!navEl) return;
    const active = navEl.querySelector<HTMLElement>('[data-active="true"]');
    if (active) {
      active.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
    }
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[60] transition-colors duration-300 backdrop-blur-xl",
        useLightTopBar
          ? scrolled
            ? "border-b border-[#141414]/15 bg-[#F4EFE4]/95 shadow-[0_8px_28px_rgba(20,20,20,0.08)]"
            : "border-b border-[#141414]/10 bg-bg/90"
          : scrolled
            ? "border-b border-[#F5F4F0]/14 bg-[#07080d]/92 shadow-[0_10px_32px_rgba(0,0,0,0.45)]"
            : "border-b border-[#F5F4F0]/10 bg-[#07080d]/78"
      )}
    >
      <div className="mx-auto flex h-[var(--nav-height)] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-10">
        {/* Left Wordmark — always high contrast */}
        <TransitionLink
          href="/"
          className="group flex min-w-0 shrink-0 items-center rounded-full py-1 transition-opacity duration-200 hover:opacity-90"
        >
          <Logo
            variant="compact"
            surface={useLightTopBar ? "paper" : "ink"}
            subtitle="20 Jan 2027 (TBD)"
            className="min-w-0"
          />
        </TransitionLink>

        {/* Desktop Inline Navigation — always visible on every scroll position */}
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
                  useLightTopBar
                    ? isActive
                      ? "text-[#F5F4F0]"
                      : "text-[#141414]/80 hover:text-[#141414]"
                    : isActive
                      ? "text-[#0B0B0C]"
                      : "text-[#F5F4F0]/85 hover:text-[#F5F4F0]"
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
        </nav>

        {/* Right Action Cluster (Sound + Persistent Sponsor CTA, ZERO hamburger button) */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => void toggleSound()}
            aria-pressed={soundEnabled}
            aria-label={
              soundEnabled ? "Sound On, click to mute audio" : "Sound Off, click to enable audio"
            }
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-full border px-3 text-[11px] font-medium transition-all sm:px-3.5",
              soundEnabled
                ? "border-highlight/60 bg-[#0B0B0C]/90 text-highlight"
                : useLightTopBar
                  ? "border-[#141414]/20 bg-[#F5F4F0]/90 text-[#141414]/85 hover:border-[#141414]"
                  : "border-[#F5F4F0]/22 bg-[#F5F4F0]/10 text-[#F5F4F0]/90 hover:border-[#F5F4F0]/55"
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
              useLightTopBar
                ? "bg-[#141414] text-[#F5F4F0] hover:bg-accent"
                : "bg-[#F5F4F0] text-[#0B0B0C] hover:bg-highlight"
            )}
          >
            <span className="hidden sm:inline">Become a Sponsor</span>
            <span className="sm:hidden">Sponsor</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Mobile & Tablet Direct Link Strip — always visible with zero hamburger menu */}
      <nav
        ref={mobileNavRef}
        aria-label="Mobile Navigation"
        className={cn(
          "no-scrollbar flex items-center gap-1 overflow-x-auto border-t px-3 py-1.5 lg:hidden",
          useLightTopBar ? "border-[#141414]/10" : "border-[#F5F4F0]/10"
        )}
      >
        {SITE_CONFIG.navItems.map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <TransitionLink
              key={item.href}
              href={item.href}
              data-active={isActive ? "true" : undefined}
              className={cn(
                "shrink-0 rounded-full px-3 py-1 text-xs font-medium tracking-wide transition-colors",
                useLightTopBar
                  ? isActive
                    ? "bg-[#141414] text-[#F5F4F0]"
                    : "text-[#141414]/75 hover:text-[#141414]"
                  : isActive
                    ? "bg-[#F5F4F0] text-[#0B0B0C]"
                    : "text-[#F5F4F0]/80 hover:text-[#F5F4F0]"
              )}
            >
              {item.label}
            </TransitionLink>
          );
        })}
      </nav>
    </header>
  );
}
