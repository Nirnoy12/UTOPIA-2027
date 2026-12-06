"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDownRight, ArrowUpRight, Calendar, MapPin, Sparkles } from "lucide-react";
import { CountdownTimer } from "@/components/hero/CountdownTimer";
import { useMotionSystem } from "@/components/motion/MotionProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import { MOTION_TOKENS } from "@/lib/motion";
import { useDeviceTier } from "@/lib/useDeviceTier";

const HeroWebGLCanvas = dynamic(
  () => import("@/components/hero/HeroWebGLCanvas").then((mod) => mod.HeroWebGLCanvas),
  { ssr: false }
);

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const { preloaderDone } = useMotionSystem();
  const { enableWebGL, isDesktopPointer, prefersReducedMotion } = useDeviceTier();

  useEffect(() => {
    if (!preloaderDone || prefersReducedMotion) return;

    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(MOTION_TOKENS.breakpoints.desktopQuery, () => {
      const lines = section.querySelectorAll<HTMLElement>(".hero-mask-line");
      const items = section.querySelectorAll<HTMLElement>(".hero-reveal-item");

      const tl = gsap.timeline({ defaults: { ease: MOTION_TOKENS.easings.gsapEnter } });
      tl.from(lines, {
        yPercent: 108,
        duration: MOTION_TOKENS.durations.slow,
        stagger: MOTION_TOKENS.staggers.splitLine,
        clearProps: "transform",
      }).from(
        items,
        {
          y: MOTION_TOKENS.distances.revealDesktopY,
          opacity: 0,
          duration: MOTION_TOKENS.durations.base,
          stagger: 0.065,
          clearProps: "transform,opacity",
        },
        "-=0.55"
      );

      return () => {
        tl.kill();
      };
    });

    mm.add(MOTION_TOKENS.breakpoints.mobileQuery, () => {
      const mobileItems = section.querySelectorAll<HTMLElement>(".hero-mobile-item");
      const tl = gsap.timeline({ defaults: { ease: MOTION_TOKENS.easings.gsapEnter } });
      tl.from(mobileItems, {
        y: MOTION_TOKENS.distances.revealMobileY,
        opacity: 0,
        duration: 0.34,
        stagger: 0.05,
        clearProps: "transform,opacity",
      });

      return () => {
        tl.kill();
      };
    });

    return () => mm.revert();
  }, [preloaderDone, prefersReducedMotion]);

  // Subtle pointer parallax for desktop right-hand stage panel
  useEffect(() => {
    const panel = parallaxRef.current;
    const section = sectionRef.current;
    if (!panel || !section || !isDesktopPointer || prefersReducedMotion) return;

    const xTo = gsap.quickTo(panel, "x", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(panel, "y", { duration: 0.6, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      xTo(nx * MOTION_TOKENS.distances.parallaxHero);
      yTo(ny * MOTION_TOKENS.distances.parallaxHero);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      gsap.set(panel, { clearProps: "x,y" });
    };
  }, [isDesktopPointer, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-border bg-bg"
    >
      {/* Background: WebGL shader on capable desktop, lightweight CSS atmosphere elsewhere */}
      <div className="pointer-events-none absolute inset-0">
        {enableWebGL ? (
          <HeroWebGLCanvas />
        ) : (
          <div className="absolute inset-0 bg-editorial-grid">
            <div
              className="absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
              }}
            />
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-bg/20 via-bg/35 to-bg"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-container px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Primary Left Column */}
          <div className="space-y-7 lg:col-span-7">
            <div className="hero-reveal-item hero-mobile-item flex flex-wrap items-center gap-2.5">
              <Badge variant="accent">
                <Calendar className="h-3 w-3" aria-hidden="true" />
                {SITE_CONFIG.dateLabel} • Tentative
              </Badge>
              <Badge variant="tba">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                Venue: {SITE_CONFIG.venueShort}
              </Badge>
              <Badge variant="neutral">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Theme TBD
              </Badge>
            </div>

            <div className="space-y-4">
              <p className="hero-reveal-item hero-mobile-item font-mono text-xs uppercase tracking-[0.22em] text-ink-muted">
                {SITE_CONFIG.hero.eyebrow}
              </p>
              <h1 className="font-display text-[3.5rem] font-bold leading-[0.9] tracking-[-0.04em] text-ink sm:text-[5.25rem] lg:text-[6.75rem]">
                {SITE_CONFIG.hero.headlineLines.map((line, i) => (
                  <span key={line} className="block overflow-hidden">
                    <span
                      className={`hero-mask-line hero-mobile-item block ${
                        i === 1 ? "text-accent" : "text-ink"
                      }`}
                    >
                      {line}
                    </span>
                  </span>
                ))}
              </h1>
            </div>

            <p className="hero-reveal-item hero-mobile-item max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {SITE_CONFIG.hero.subheadline}
            </p>

            {/* Primary Sponsor Conversion & Navigation CTAs */}
            <div className="hero-reveal-item hero-mobile-item flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                href={SPONSOR_FORM_URL}
                external
                variant="primary"
                size="lg"
                magnetic
                cursorMode="magnetic"
                className="w-full sm:w-auto"
              >
                {SITE_CONFIG.hero.primaryCta}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-fast group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Button>

              <Button
                href="/sponsors"
                variant="secondary"
                size="lg"
                cursorMode="view"
              >
                {SITE_CONFIG.hero.secondaryCta}
                <ArrowDownRight className="h-4 w-4 text-accent" />
              </Button>

              <Button href="/events" variant="outline" size="lg">
                {SITE_CONFIG.hero.tertiaryCta}
              </Button>
            </div>
          </div>

          {/* Right Stage Card — Countdown + Sponsor Credibility Snapshot */}
          <div className="lg:col-span-5">
            <div
              ref={parallaxRef}
              className="hero-reveal-item hero-mobile-item rounded-xl border border-border-strong bg-surface/85 p-5 shadow-elev-3 backdrop-blur-xl sm:p-7"
            >
              <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    Countdown To Kickoff
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {SITE_CONFIG.dateLabel}{" "}
                    <span className="font-mono text-xs text-ink-subtle">(Tentative)</span>
                  </p>
                </div>
                <span className="rounded-pill border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  2027
                </span>
              </div>

              <CountdownTimer targetISO={SITE_CONFIG.tentativeDateISO} />

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-border pt-5">
                {SITE_CONFIG.stats.slice(0, 2).map((stat) => (
                  <div
                    key={stat.id}
                    className="rounded-md border border-border bg-bg/60 p-3.5"
                  >
                    <p className="font-display text-2xl font-bold tracking-tight text-ink">
                      {stat.prefix}
                      {stat.value.toLocaleString("en-IN")}
                      <span className="text-accent">{stat.suffix}</span>
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">{stat.label}</p>
                  </div>
                ))}
              </div>

              <p className="mt-4 font-mono text-[11px] leading-relaxed text-ink-subtle">
                * Projected campus reach & placeholder metrics prior to final venue & theme announcement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
