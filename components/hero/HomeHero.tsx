"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { ArrowRight, ArrowUpRight, Calendar, MapPin, Sparkles } from "lucide-react";
import { CountdownTimer } from "@/components/hero/CountdownTimer";
import { useMotionSystem } from "@/components/motion/MotionProvider";
import {
  ChhapaBorder,
  CourtyardPosterArt,
  KundGrid,
  TaalChakra,
  ToranFrame,
} from "@/components/motifs/FestivalMotifs";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import { MOTION_TOKENS } from "@/lib/motion";
import { useDeviceTier } from "@/lib/useDeviceTier";

gsap.registerPlugin(ScrollTrigger);

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const motifWrapRef = useRef<HTMLDivElement>(null);
  const posterCardRef = useRef<HTMLDivElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);

  const { preloaderDone } = useMotionSystem();
  const { isDesktopPointer, prefersReducedMotion } = useDeviceTier();

  // 1. Orchestrated Hero Entrance: SplitType Masked Lines + SVG Motif Draw
  useEffect(() => {
    if (!preloaderDone || prefersReducedMotion) return;

    const section = sectionRef.current;
    const headlineEl = headlineRef.current;
    if (!section || !headlineEl) return;

    const split = new SplitType(headlineEl, { types: "lines,words" });
    split.lines?.forEach((line) => {
      line.style.overflow = "hidden";
      line.style.paddingBottom = "0.06em";
    });

    const strokePaths = section.querySelectorAll<SVGGeometryElement>(".hero-motif-draw");
    strokePaths.forEach((p) => {
      const len = p.getTotalLength?.() ?? 420;
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    });

    const mm = gsap.matchMedia();

    mm.add(MOTION_TOKENS.breakpoints.desktopQuery, () => {
      const items = section.querySelectorAll<HTMLElement>(".hero-reveal-item");

      const tl = gsap.timeline({ defaults: { ease: MOTION_TOKENS.easings.gsapEnter } });

      if (split.words && split.words.length > 0) {
        tl.from(split.words, {
          yPercent: 108,
          duration: MOTION_TOKENS.durations.slow,
          stagger: MOTION_TOKENS.staggers.splitLine,
          clearProps: "transform",
        });
      }

      tl.to(
        strokePaths,
        {
          strokeDashoffset: 0,
          duration: 1.0,
          stagger: 0.02,
          ease: MOTION_TOKENS.easings.gsapEnter,
        },
        0.08
      ).from(
        items,
        {
          y: MOTION_TOKENS.distances.revealDesktopY,
          opacity: 0,
          duration: MOTION_TOKENS.durations.base,
          stagger: 0.055,
          clearProps: "transform,opacity",
        },
        0.16
      );

      // Gentle rhythmic breathing sway on TaalChakra
      const sway = gsap.to(motifWrapRef.current, {
        rotation: 18,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: MOTION_TOKENS.easings.gsapEnter,
      });

      return () => {
        tl.kill();
        sway.kill();
      };
    });

    mm.add(MOTION_TOKENS.breakpoints.mobileQuery, () => {
      const mobileItems = section.querySelectorAll<HTMLElement>(".hero-mobile-item");
      const tl = gsap.timeline({ defaults: { ease: MOTION_TOKENS.easings.gsapEnter } });

      if (split.words && split.words.length > 0) {
        tl.from(split.words, {
          yPercent: 100,
          duration: 0.45,
          stagger: 0.04,
          clearProps: "transform",
        });
      }

      tl.to(
        strokePaths,
        {
          strokeDashoffset: 0,
          duration: 0.65,
          ease: MOTION_TOKENS.easings.gsapEnter,
        },
        0
      ).from(
        mobileItems,
        {
          y: MOTION_TOKENS.distances.revealMobileY,
          opacity: 0,
          duration: 0.34,
          stagger: 0.045,
          clearProps: "transform,opacity",
        },
        0.08
      );

      return () => {
        tl.kill();
      };
    });

    return () => {
      mm.revert();
      split.revert();
    };
  }, [preloaderDone, prefersReducedMotion]);

  // 2. Desktop Pointer Parallax & Scroll-Scrubbed Broadsheet Marquee
  useEffect(() => {
    const section = sectionRef.current;
    const posterCard = posterCardRef.current;
    const motifWrap = motifWrapRef.current;
    if (!section || !isDesktopPointer || prefersReducedMotion) return;

    const cleanups: Array<() => void> = [];

    if (posterCard && motifWrap) {
      const cardX = gsap.quickTo(posterCard, "x", { duration: 0.6, ease: "power3.out" });
      const cardY = gsap.quickTo(posterCard, "y", { duration: 0.6, ease: "power3.out" });
      const motifX = gsap.quickTo(motifWrap, "x", { duration: 0.8, ease: "power3.out" });
      const motifY = gsap.quickTo(motifWrap, "y", { duration: 0.8, ease: "power3.out" });

      const onMove = (e: PointerEvent) => {
        const rect = section.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
        cardX(nx * (MOTION_TOKENS.distances.parallaxHero * 0.7));
        cardY(ny * (MOTION_TOKENS.distances.parallaxHero * 0.7));
        motifX(-nx * MOTION_TOKENS.distances.parallaxHero);
        motifY(-ny * MOTION_TOKENS.distances.parallaxHero);
      };

      const onLeave = () => {
        cardX(0);
        cardY(0);
        motifX(0);
        motifY(0);
      };

      section.addEventListener("pointermove", onMove, { passive: true });
      section.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        section.removeEventListener("pointermove", onMove);
        section.removeEventListener("pointerleave", onLeave);
        gsap.set([posterCard, motifWrap], { clearProps: "x,y" });
      });
    }

    if (marqueeTrackRef.current) {
      const scrollMarquee = gsap.to(marqueeTrackRef.current, {
        xPercent: -20,
        ease: MOTION_TOKENS.easings.gsapEnter,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      cleanups.push(() => {
        scrollMarquee.scrollTrigger?.kill();
        scrollMarquee.kill();
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, [isDesktopPointer, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-ink bg-bg text-ink"
    >
      {/* Subtle architectural broadsheet grid */}
      <div aria-hidden="true" className="bg-broadsheet-grid pointer-events-none absolute inset-0" />
      <KundGrid className="absolute -right-24 top-8 h-[420px] w-[680px] opacity-55" />

      {/* Desktop Left Margin Vertical Spine */}
      <aside
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-3 top-8 hidden select-none items-center xl:flex"
      >
        <p
          className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-subtle"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          {SITE_CONFIG.hero.posterCaption} • 20 JAN 2027 (TENTATIVE)
        </p>
      </aside>

      <div className="relative z-10 mx-auto max-w-container px-4 pb-10 pt-5 sm:px-6 sm:pb-12 sm:pt-7 lg:px-10 lg:pb-12 lg:pt-8">
        {/* Compact Top Metadata Stamp Row */}
        <div className="hero-reveal-item hero-mobile-item flex flex-wrap items-center justify-between gap-2 border-b border-border-strong pb-3.5 sm:pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent" className="px-2.5 py-0.5 text-[10px] sm:px-3 sm:py-1 sm:text-[11px]">
              <Calendar className="h-3 w-3" aria-hidden="true" />
              {SITE_CONFIG.dateLabel} • Tentative
            </Badge>
            <Badge variant="outline" className="px-2.5 py-0.5 text-[10px] sm:px-3 sm:py-1 sm:text-[11px]">
              <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
              Venue: {SITE_CONFIG.venueShort}
            </Badge>
            <Badge variant="highlight" className="px-2.5 py-0.5 text-[10px] sm:px-3 sm:py-1 sm:text-[11px]">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Theme TBD
            </Badge>
          </div>
          <p className="hidden text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted lg:block">
            {SITE_CONFIG.hero.eyebrow}
          </p>
        </div>

        {/* Single Unified Asymmetric 12-Col Poster Grid: Everything Above Fold on Desktop 1440x900 */}
        <div className="relative mt-6 grid items-start gap-8 lg:mt-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Column (Cols 1-7): Monumental SplitType Poster + Story + CTAs + Stats */}
          <div className="relative z-10 space-y-5 sm:space-y-6 lg:col-span-7">
            {/* TaalChakra positioned cleanly behind headline corner on mobile (no text overlap) and top-right on desktop */}
            <div
              ref={motifWrapRef}
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-6 -z-10 h-40 w-40 opacity-35 sm:h-52 sm:w-52 lg:-right-20 lg:-top-10 lg:h-64 lg:w-64 lg:opacity-70"
            >
              <TaalChakra className="h-full w-full text-ink" drawClass="hero-motif-draw" />
            </div>

            <h1
              ref={headlineRef}
              aria-label={SITE_CONFIG.name}
              className="font-display text-[clamp(3.65rem,13vw,8.75rem)] font-extrabold leading-[0.86] tracking-[-0.04em] text-ink"
            >
              <span className="block">{SITE_CONFIG.hero.headlineLines[0]}</span>
              <span className="block pl-[9vw] text-accent sm:pl-[6vw] lg:pl-[4.5rem]">
                {SITE_CONFIG.hero.headlineLines[1]}
              </span>
            </h1>

            <p className="hero-reveal-item hero-mobile-item max-w-[52ch] text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
              {SITE_CONFIG.hero.subheadline}
            </p>

            {/* Primary CTA + Secondary Actions: Completely visible above the fold on 1440x900 & 390x844 */}
            <div className="hero-reveal-item hero-mobile-item flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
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

              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3">
                <Button
                  href="/sponsors"
                  variant="secondary"
                  size="md"
                  cursorMode="view"
                  className="w-full sm:h-13 sm:min-h-[3.25rem] sm:w-auto sm:px-6"
                >
                  {SITE_CONFIG.hero.secondaryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                <Button
                  href="/events"
                  variant="outline"
                  size="md"
                  className="w-full sm:h-13 sm:min-h-[3.25rem] sm:w-auto sm:px-6"
                >
                  {SITE_CONFIG.hero.tertiaryCta}
                </Button>
              </div>
            </div>

            {/* Broadsheet Quick Facts */}
            <div className="hero-reveal-item hero-mobile-item grid grid-cols-3 gap-4 border-t border-border-strong pt-4 sm:pt-5">
              {SITE_CONFIG.stats.slice(0, 3).map((stat) => (
                <div key={stat.id}>
                  <p className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {stat.prefix}
                    {stat.value.toLocaleString("en-IN")}
                    <span className="text-accent">{stat.suffix}</span>
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-ink-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (Cols 8-12): Toran-Framed Courtyard Art + Countdown */}
          <div className="lg:col-span-5">
            <div
              ref={posterCardRef}
              className="hero-reveal-item hero-mobile-item overflow-hidden rounded-lg border border-ink bg-surface shadow-elev-4"
            >
              <ToranFrame className="h-5 bg-surface-elevated px-2 pt-0.5" />

              <div className="aspect-[16/10] w-full overflow-hidden border-y border-border-strong">
                <CourtyardPosterArt />
              </div>

              <div className="space-y-3.5 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                      Countdown to Opening Courtyard
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-ink">
                      {SITE_CONFIG.dateLabel}{" "}
                      <span className="font-normal text-ink-muted">(Tentative)</span>
                    </p>
                  </div>
                  <Badge variant="highlight">45+ Colleges</Badge>
                </div>

                <CountdownTimer targetISO={SITE_CONFIG.tentativeDateISO} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marigold Youthful Festival Marquee Strip */}
      <div className="border-t border-ink bg-highlight py-2 text-highlight-ink">
        <div className="overflow-hidden whitespace-nowrap">
          <div
            ref={marqueeTrackRef}
            className="inline-flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em]"
          >
            <span>{SITE_CONFIG.hero.marqueeLine}</span>
            <span aria-hidden="true">✦</span>
            <span>{SITE_CONFIG.hero.marqueeLine}</span>
            <span aria-hidden="true">✦</span>
          </div>
        </div>
      </div>
      <ChhapaBorder />
    </section>
  );
}
