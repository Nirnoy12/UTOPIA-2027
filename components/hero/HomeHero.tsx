"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, Calendar, MapPin, Sparkles } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { CountdownTimer } from "@/components/hero/CountdownTimer";
import { useMotionSystem } from "@/components/motion/MotionProvider";
import { useSkin } from "@/components/skins/SkinProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BRAND_ASSETS } from "@/data/brand";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import {
  counterOnBeat,
  depthParallax,
  MOTION_TOKENS,
  NAMED_EASINGS,
  splitReveal,
  stampLand,
  strokeDraw,
  tickerWithVelocity,
  useBeatClock,
  useDeviceCapabilities,
} from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

// Strictly max ONE lazy-loaded WebGL canvas site-wide (desktop high-tier only)
const HeroWebGLCanvas = dynamic(
  () => import("@/components/hero/HeroWebGLCanvas").then((mod) => mod.HeroWebGLCanvas),
  { ssr: false }
);

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const midLayerRef = useRef<HTMLDivElement>(null);
  const fgLayerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaStampRef = useRef<HTMLDivElement>(null);
  const motifWrapRef = useRef<HTMLDivElement>(null);
  const posterCardRef = useRef<HTMLDivElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const statRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const { preloaderDone, layers } = useMotionSystem();
  const beatSnapshot = useBeatClock("beat");
  const { skin } = useSkin();
  const {
    isDesktopPointer,
    prefersReducedMotion,
    enableWebGL,
    capabilityTier,
  } = useDeviceCapabilities();
  const [idleWebGLReady, setIdleWebGLReady] = useState(false);

  // Defer WebGL shader setup until preloader closes & main thread hits idle
  useEffect(() => {
    if (!preloaderDone || !enableWebGL || !layers.webgl || capabilityTier !== "high") {
      setIdleWebGLReady(false);
      return;
    }
    const timer = window.setTimeout(() => setIdleWebGLReady(true), 250);
    return () => window.clearTimeout(timer);
  }, [preloaderDone, enableWebGL, layers.webgl, capabilityTier]);

  const Divider = skin.motifs.Divider;
  const CornerFrame = skin.motifs.CornerFrame;
  const InteractiveRing = skin.motifs.InteractiveRing;
  const HeroArtwork = skin.motifs.HeroArtwork;

  // 1. First 10s Establishing Shot: 14vw SplitType Reveal, Motif Draw, Stamp CTA & Beat-Tick Counters
  useEffect(() => {
    if (!preloaderDone || prefersReducedMotion) return;

    const section = sectionRef.current;
    const headlineEl = headlineRef.current;
    if (!section || !headlineEl) return;

    const cleanups: Array<() => void> = [];
    const split = splitReveal(headlineEl, {
      duration: skin.motion.durations.slow,
      stagger: skin.motion.staggerLine,
      ease: skin.motion.easings.gsapPress,
    });
    if (split) cleanups.push(split.revert);

    const strokePaths = section.querySelectorAll<SVGGeometryElement>(".hero-motif-draw");
    const drawTween = strokeDraw(strokePaths, {
      duration: isDesktopPointer ? 0.95 : 0.6,
      stagger: 0.02,
      ease: skin.motion.easings.gsapPress,
    });

    const mm = gsap.matchMedia();

    mm.add(MOTION_TOKENS.breakpoints.desktopQuery, () => {
      const items = section.querySelectorAll<HTMLElement>(".hero-reveal-item");
      const tl = gsap.timeline({ defaults: { ease: skin.motion.easings.gsapSettle } });

      if (posterCardRef.current) {
        // Crisp optical rack-focus & push-in settle (subtle 1.5px -> 0, zero murky fuzz)
        tl.fromTo(
          posterCardRef.current,
          { scale: 1.028, filter: "blur(1.5px)" },
          {
            scale: 1,
            filter: "blur(0px)",
            duration: 0.34,
            ease: skin.motion.easings.gsapPress,
            clearProps: "filter,transform",
          },
          0.02
        );
      }

      tl.from(
        items,
        {
          y: MOTION_TOKENS.distances.revealDesktopY,
          duration: skin.motion.durations.base,
          stagger: 0.045,
          clearProps: "transform",
        },
        0.04
      );

      // Idle living rotation on motif ring when Ambient Idle layer is active
      let sway: gsap.core.Tween | null = null;
      if (layers.idle && motifWrapRef.current) {
        sway = gsap.to(motifWrapRef.current, {
          rotation: 16,
          duration: 10,
          repeat: -1,
          yoyo: true,
          ease: NAMED_EASINGS.drift.gsap,
        });
      }

      const stampTl = ctaStampRef.current ? stampLand(ctaStampRef.current, 0.05) : null;

      return () => {
        tl.kill();
        sway?.kill();
        stampTl?.kill();
      };
    });

    mm.add(MOTION_TOKENS.breakpoints.mobileQuery, () => {
      const mobileItems = section.querySelectorAll<HTMLElement>(".hero-mobile-item");
      const tl = gsap.timeline({ defaults: { ease: skin.motion.easings.gsapPress } });

      tl.from(
        mobileItems,
        {
          y: MOTION_TOKENS.distances.revealMobileY,
          duration: 0.34,
          stagger: 0.04,
          clearProps: "transform",
        },
        0.04
      );

      return () => tl.kill();
    });

    // BeatClock counter ticks for quick stats
    const unsubs = SITE_CONFIG.stats.slice(0, 3).map((stat, idx) => {
      const el = statRefs.current[idx];
      if (!el) return () => {};
      return counterOnBeat(el, stat.value, {
        steps: 6,
        formatter: (v) => v.toLocaleString("en-IN"),
      });
    });

    return () => {
      drawTween.kill();
      mm.revert();
      cleanups.forEach((fn) => fn());
      unsubs.forEach((u) => u());
    };
  }, [preloaderDone, prefersReducedMotion, isDesktopPointer, layers.idle, skin]);

  // 2. Desktop 3-Layer Depth Parallax + Scroll Velocity Marquee Ticker
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !isDesktopPointer || prefersReducedMotion) return;

    const cleanups: Array<() => void> = [];

    if (layers.parallax) {
      cleanups.push(
        depthParallax(
          section,
          [
            { el: bgLayerRef.current, depth: -0.35 },
            { el: midLayerRef.current, depth: -0.7 },
            { el: fgLayerRef.current, depth: 0.28 },
          ],
          18
        )
      );
    }

    if (marqueeTrackRef.current) {
      const ticker = tickerWithVelocity(marqueeTrackRef.current, 28);
      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => ticker.bumpVelocity(self.getVelocity()),
      });
      cleanups.push(() => {
        st.kill();
        ticker.kill();
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, [isDesktopPointer, prefersReducedMotion, layers.parallax]);

  const showWebGL = idleWebGLReady && enableWebGL && layers.webgl && capabilityTier === "high";

  return (
    <section
      id="ch-01"
      ref={sectionRef}
      data-chapter="01"
      className="relative overflow-hidden border-b border-ink bg-bg text-ink"
    >
      {/* DEPTH LAYER 1 (bg: 0.25x): Atmospheric Grid + Optional Single Lazy WebGL Layer */}
      <div
        ref={bgLayerRef}
        data-depth="bg"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        {showWebGL && <HeroWebGLCanvas />}
        <div className="bg-broadsheet-grid relative h-full w-full opacity-90" />
      </div>

      {/* Desktop Left Margin Rotated Chapter Spine */}
      <aside
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-3 top-8 z-20 hidden select-none items-center xl:flex"
      >
        <p
          className="whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-subtle"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          01 / 06 • {skin.copy.posterCaption} • {skin.motion.beatClock.bpm} BPM
        </p>
      </aside>

      <div className="relative z-10 mx-auto max-w-container px-4 pb-10 pt-4 sm:px-6 sm:pb-12 sm:pt-6 lg:px-10 lg:pb-12 lg:pt-8">
        {/* Hairline Running Header + Live Taal Beat Indicator (100% readable muted) */}
        <div className="hero-reveal-item hero-mobile-item flex flex-wrap items-center justify-between gap-1.5 border-b border-border-strong pb-3 sm:gap-2 sm:pb-4">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <Badge variant="accent" className="px-2.5 py-0.5 text-[10px] sm:px-3 sm:py-1 sm:text-[11px]">
              <Calendar className="h-3 w-3" aria-hidden="true" />
              29–30 Jan 2027 • Tentative
            </Badge>
            <Badge variant="outline" className="px-2.5 py-0.5 text-[10px] sm:px-3 sm:py-1 sm:text-[11px]">
              <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
              Venue: {SITE_CONFIG.venueShort}
            </Badge>
            <Badge variant="highlight" className="px-2.5 py-0.5 text-[10px] sm:px-3 sm:py-1 sm:text-[11px]">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {skin.copy.themeBadge}
            </Badge>
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              01 / 06 • {skin.copy.heroEyebrow}
            </span>
            <span
              aria-hidden="true"
              className={`inline-flex items-center gap-1 rounded-pill border border-border-strong px-2 py-0.5 font-mono text-[10px] ${
                beatSnapshot.isSam ? "border-accent text-accent" : "text-ink-subtle"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full transition-transform ${
                  beatSnapshot.isSam ? "scale-125 bg-accent" : "bg-ink-muted/60"
                }`}
              />
              {String(beatSnapshot.beat).padStart(2, "0")}/16
            </span>
          </div>
        </div>

        {/* Asymmetric 12-Col Editorial Poster Stage */}
        <div className="relative mt-6 grid items-start gap-8 lg:mt-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* DEPTH LAYER 3 (fg: 1.0x): Monumental SplitType Poster + Story + CTAs + Counters */}
          <div ref={fgLayerRef} data-depth="fg" className="relative z-10 space-y-5 sm:space-y-6 lg:col-span-7">
            {/* DEPTH LAYER 2a (mid: 0.6x): Skin InteractiveRing synced to BeatClock */}
            <div
              ref={midLayerRef}
              data-depth="mid"
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-6 -z-10 h-40 w-40 opacity-35 sm:h-52 sm:w-52 lg:-right-20 lg:-top-10 lg:h-64 lg:w-64 lg:opacity-75"
            >
              <div
                ref={motifWrapRef}
                className={`h-full w-full transition-transform duration-instant ${
                  beatSnapshot.isSam && !beatSnapshot.degraded ? "scale-[1.035]" : "scale-100"
                }`}
              >
                <InteractiveRing className="h-full w-full text-ink" drawClass="hero-motif-draw" />
              </div>
            </div>

            <h1
              ref={headlineRef}
              aria-label={SITE_CONFIG.name}
              className="font-display font-extrabold text-ink"
              style={{
                fontSize:
                  skin.id === "beyond-the-ordinary"
                    ? "clamp(2.85rem, 8.2vw, 6.2rem)"
                    : "clamp(3.45rem, 11.8vw, 8.35rem)",
                lineHeight: skin.fonts.displayLeading,
                letterSpacing: skin.fonts.displayTracking,
              }}
            >
              <span className="block">{BRAND_ASSETS.wordmarkPrimary}</span>
              <span className="block pl-[8vw] text-accent sm:pl-[6vw] lg:pl-[4.5rem]">
                {BRAND_ASSETS.wordmarkYear}
              </span>
            </h1>

            <p className="hero-reveal-item hero-mobile-item max-w-[54ch] text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
              {skin.copy.subheadline}
            </p>

            {/* Primary CTA (stampLand weight) + Secondary Navigation */}
            <div className="hero-reveal-item hero-mobile-item flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <div ref={ctaStampRef} className="w-full sm:w-auto">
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
              </div>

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

            {/* Broadsheet Quick Facts (Beat-Synced Counters) */}
            <div className="hero-reveal-item hero-mobile-item grid grid-cols-3 gap-4 border-t border-border-strong pt-4 sm:pt-5">
              {SITE_CONFIG.stats.slice(0, 3).map((stat, idx) => (
                <div key={stat.id}>
                  <p className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {stat.prefix}
                    <span
                      ref={(node) => {
                        statRefs.current[idx] = node;
                      }}
                    >
                      {stat.value.toLocaleString("en-IN")}
                    </span>
                    <span className="text-accent">{stat.suffix}</span>
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-ink-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* DEPTH LAYER 2b (mid: 0.6x): Skin-Framed HeroArtwork + Live Beat Countdown */}
          <div className="lg:col-span-5">
            <div
              ref={posterCardRef}
              className="hero-reveal-item hero-mobile-item overflow-hidden rounded-lg border border-ink bg-surface shadow-elev-4"
            >
              <CornerFrame className="h-5 bg-surface-elevated px-2 pt-0.5" />

              <div className="aspect-[16/10] w-full overflow-hidden border-y border-border-strong">
                <HeroArtwork className="h-full w-full" interactive={isDesktopPointer} />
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
                  <Logo variant="monogram" className="text-xs" />
                </div>

                <CountdownTimer targetISO={SITE_CONFIG.tentativeDateISO} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll-Velocity Skewed Marquee Strip */}
      <div className="border-t border-ink bg-highlight py-2 text-highlight-ink">
        <div className="overflow-hidden whitespace-nowrap">
          <div
            ref={marqueeTrackRef}
            className="inline-flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em] will-change-transform"
          >
            <span>{skin.copy.marqueeLine}</span>
            <span aria-hidden="true">✦</span>
            <span>{skin.copy.marqueeLine}</span>
            <span aria-hidden="true">✦</span>
            <span>{skin.copy.marqueeLine}</span>
            <span aria-hidden="true">✦</span>
          </div>
        </div>
      </div>
      <Divider />
    </section>
  );
}
