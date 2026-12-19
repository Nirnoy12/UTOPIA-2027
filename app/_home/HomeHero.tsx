"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { useMotionSystem, useSkin } from "@/components/MotionSystem";
import { ProductionQuotationCard } from "@/components/ProductionQuotationCard";
import { Button } from "@/components/ui";
import { PRODUCTION_QUOTATION, SITE_CONFIG, SPONSORS_PATH } from "@/data/site";
import { useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

const QUOTATION_NOTICE_TEXT = "Interested in event management and production? Contact us.";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeTimeLeft(targetMs: number): TimeLeft {
  const diff = Math.max(0, targetMs - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function FlipCard({
  value,
  label,
  reduceMotion,
}: {
  value: string;
  label: string;
  reduceMotion: boolean;
}) {
  const prevRef = useRef(value);
  const [flipState, setFlipState] = useState<{
    current: string;
    previous: string;
    tick: number;
    flipping: boolean;
  }>({
    current: value,
    previous: value,
    tick: 0,
    flipping: false,
  });

  useEffect(() => {
    if (value !== prevRef.current) {
      const previous = prevRef.current;
      prevRef.current = value;
      setFlipState((s) => ({
        current: value,
        previous,
        tick: s.tick + 1,
        flipping: !reduceMotion,
      }));
    }
  }, [value, reduceMotion]);

  useEffect(() => {
    if (!flipState.flipping) return;
    const t = window.setTimeout(() => {
      setFlipState((s) => ({ ...s, flipping: false }));
    }, 500);
    return () => window.clearTimeout(t);
  }, [flipState.flipping, flipState.tick]);

  const digitClass =
    "font-display text-[1.65rem] font-extrabold leading-none tracking-[-0.03em] tabular-nums-strict select-none min-[380px]:text-[1.95rem] sm:text-[2.45rem]";

  return (
    <div className="flex flex-col items-center">
      <div
        className="relative h-[54px] w-[52px] overflow-hidden rounded-xl border border-[#f5b841]/40 bg-[#251b18] shadow-[0_12px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.14)] min-[380px]:h-[62px] min-[380px]:w-[60px] sm:h-[76px] sm:w-[72px] sm:rounded-2xl"
        style={{ perspective: "720px" }}
      >
        <div className="relative h-1/2 w-full overflow-hidden bg-gradient-to-b from-[#352520] to-[#231917]">
          <div className="absolute inset-x-0 top-0 flex h-[200%] items-center justify-center">
            <span className={cn(digitClass, "text-[#fcf6ea]")}>{flipState.current}</span>
          </div>
        </div>
        <div className="relative h-1/2 w-full overflow-hidden bg-gradient-to-b from-[#17110f] to-[#291d1a]">
          <div className="absolute inset-x-0 bottom-0 flex h-[200%] items-center justify-center">
            <span className={cn(digitClass, "text-[#f2e8da]")}>
              {flipState.flipping ? flipState.previous : flipState.current}
            </span>
          </div>
        </div>
        {flipState.flipping && (
          <div
            key={`top-${flipState.tick}`}
            aria-hidden="true"
            className="flip-flap-top pointer-events-none absolute inset-x-0 top-0 z-10 h-1/2 overflow-hidden bg-gradient-to-b from-[#352520] to-[#231917]"
          >
            <div className="absolute inset-x-0 top-0 flex h-[200%] items-center justify-center">
              <span className={cn(digitClass, "text-[#fcf6ea]")}>{flipState.previous}</span>
            </div>
          </div>
        )}
        {flipState.flipping && (
          <div
            key={`bot-${flipState.tick}`}
            aria-hidden="true"
            className="flip-flap-bottom pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1/2 overflow-hidden bg-gradient-to-b from-[#17110f] to-[#291d1a] shadow-[inset_0_4px_10px_rgba(0,0,0,0.45)]"
          >
            <div className="absolute inset-x-0 bottom-0 flex h-[200%] items-center justify-center">
              <span className={cn(digitClass, "text-[#f2e8da]")}>{flipState.current}</span>
            </div>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-30 h-[2px] -translate-y-1/2 bg-[#0d0908] shadow-[0_1px_0_rgba(255,255,255,0.08)]"
        />
      </div>
      <span className="mt-2 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#f5b841] sm:text-[10px]">
        {label}
      </span>
    </div>
  );
}

function CountdownTimer({
  targetISO,
  noAnimation,
}: {
  targetISO: string;
  noAnimation: boolean;
}) {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const targetMs = new Date(targetISO).getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(computeTimeLeft(targetMs));
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(targetMs));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetMs]);

  const units = [
    { label: "DAYS", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
    { label: "HOURS", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: "MINS", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: "SECS", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  return (
    <div
      aria-label="Countdown to UTOPIA 2K27"
      className="relative rounded-3xl border border-[#f5b841]/35 bg-[#1b1514] p-4 shadow-[0_22px_50px_rgba(24,17,15,0.28)] sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between gap-4 border-b border-[#fcf6ea]/12 pb-2.5">
        <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#fcf6ea]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#f5b841] shadow-[0_0_8px_#f5b841]" />
          COMING SOON
        </span>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#f5b841]">
          29 – 30 JAN 2027
        </span>
      </div>

      <div className="flex items-start justify-center gap-2.5 sm:gap-3">
        {units.map((unit) => (
          <FlipCard
            key={unit.label}
            value={unit.value}
            label={unit.label}
            reduceMotion={prefersReducedMotion || noAnimation}
          />
        ))}
      </div>
    </div>
  );
}

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleGroupRef = useRef<HTMLDivElement>(null);
  const timerWrapRef = useRef<HTMLDivElement>(null);
  const [showQuotationModal, setShowQuotationModal] = useState(false);

  const { preloaderDone, layers } = useMotionSystem();
  const { skin } = useSkin();
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();

  const noMobileMotion = !isDesktopPointer || prefersReducedMotion;

  useEffect(() => {
    if (!showQuotationModal) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowQuotationModal(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [showQuotationModal]);

  useEffect(() => {
    if (!preloaderDone || noMobileMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 30,
        opacity: 0,
        scale: 0.96,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, section);

    if (isDesktopPointer && layers.parallax) {
      const titleX = titleGroupRef.current
        ? gsap.quickTo(titleGroupRef.current, "x", { duration: 0.7, ease: "power3.out" })
        : null;
      const titleY = titleGroupRef.current
        ? gsap.quickTo(titleGroupRef.current, "y", { duration: 0.7, ease: "power3.out" })
        : null;
      const timerX = timerWrapRef.current
        ? gsap.quickTo(timerWrapRef.current, "x", { duration: 0.85, ease: "power3.out" })
        : null;
      const timerY = timerWrapRef.current
        ? gsap.quickTo(timerWrapRef.current, "y", { duration: 0.85, ease: "power3.out" })
        : null;

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
        const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
        titleX?.(-nx * 10);
        titleY?.(-ny * 8);
        timerX?.(nx * 12);
        timerY?.(ny * 8);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      cleanups.push(() => window.removeEventListener("pointermove", onMove));
    }

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, [preloaderDone, noMobileMotion, isDesktopPointer, layers.parallax, skin]);

  return (
    <section
      id="ch-01"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-bg pt-[5.25rem] text-[#18110f] sm:pt-24 lg:pt-[calc(var(--nav-height)+1.25rem)]"
    >
      {/* Rich Warm Crimson & Marigold Stage Halos + Concentric Rings (Matching /events) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-1/2 h-[660px] w-[660px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75 blur-[130px]"
          style={{ background: "radial-gradient(circle, rgba(235,94,40,0.22), transparent 70%)" }}
        />
        <div
          className="absolute -left-24 top-1/4 h-[460px] w-[460px] rounded-full opacity-80 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(230,59,34,0.24), transparent 72%)" }}
        />
        <div
          className="absolute -right-24 bottom-1/4 h-[460px] w-[460px] rounded-full opacity-85 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(245,184,65,0.32), transparent 72%)" }}
        />
        <div className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#18110f]/[0.08] lg:h-[780px] lg:w-[780px]" />
        <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d9381e]/[0.16] lg:h-[560px] lg:w-[560px]" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between px-4 sm:px-8 lg:px-10">
        {/* Top Metadata Strip */}
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-3 border-b border-[#18110f]/15 pb-3.5 text-[11px] uppercase tracking-[0.2em]">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-4 py-1.5 font-mono font-bold text-[#fcf6ea] shadow-[0_8px_22px_rgba(217,56,30,0.32)]">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {SITE_CONFIG.dateLabel}
          </span>
          <a
            href={SITE_CONFIG.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#18110f]/20 bg-[#fffaf1] px-4 py-1.5 font-mono font-bold text-[#18110f] shadow-[0_6px_18px_rgba(24,17,15,0.08)] transition-colors hover:border-[#d9381e] hover:text-[#d9381e]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#d9381e]" aria-hidden="true" />
            {SITE_CONFIG.venueShort}
          </a>
        </div>

        {/* Center 12-Column Split */}
        <div className="my-auto grid items-center gap-7 py-4 sm:py-6 lg:grid-cols-12 lg:items-end lg:gap-10 lg:py-8">
          {/* Left Typographic Hero */}
          <div ref={titleGroupRef} className="space-y-6 text-center lg:col-span-7 lg:text-left">
            <h1
              className="hero-stagger font-display font-extrabold uppercase leading-[0.86] tracking-[-0.045em] text-[#18110f]"
              style={{ fontSize: "clamp(3.15rem, 11vw, 9.2rem)" }}
            >
              <span className="block">{SITE_CONFIG.hero.headlineLines[0]}</span>
              <span className="block italic text-[#d9381e]">
                {SITE_CONFIG.hero.headlineLines[1]}
              </span>
            </h1>

            <div className="hero-stagger flex flex-wrap items-center justify-center gap-3.5 pt-2 lg:justify-start">
              <Button
                href={SPONSORS_PATH}
                variant="primary"
                size="lg"
                magnetic
                cursorMode="magnetic"
                className="!rounded-full !border-0 !bg-gradient-to-r !from-[#d9381e] !via-[#eb5e28] !to-[#f5a832] !px-8 !py-4 !text-sm !font-extrabold !text-[#fcf6ea] shadow-[0_14px_34px_rgba(217,56,30,0.34)] transition-transform duration-300 hover:-translate-y-0.5 hover:scale-[1.02]"
              >
                {SITE_CONFIG.hero.primaryCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                href="/events"
                variant="outline"
                size="lg"
                magnetic
                cursorMode="view"
                className="!rounded-full !border !border-[#18110f] !bg-[#1b1514] !px-7 !py-4 !text-sm !font-bold !text-[#fcf6ea] shadow-[0_14px_30px_rgba(24,17,15,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:!bg-[#d9381e] hover:!border-[#d9381e]"
              >
                Explore Events
                <ArrowRight className="h-4 w-4 text-[#f5b841]" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Right Countdown Timepiece */}
          <div ref={timerWrapRef} className="hero-stagger flex flex-col items-center lg:col-span-5 lg:items-end">
            <div className="w-full max-w-[440px]">
              {SITE_CONFIG.tentativeDateISO ? (
                <CountdownTimer targetISO={SITE_CONFIG.tentativeDateISO} noAnimation={noMobileMotion} />
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* Saturated Crimson-to-Marigold Ticker Strip (Animated Marquee on Mobile & Desktop) */}
      <div className="relative z-10 mt-5 overflow-hidden border-y-2 border-[#18110f] bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] py-3.5 text-[#fffaf1] shadow-[0_12px_30px_rgba(217,56,30,0.34)] sm:py-4">
        <div className="utopia-marquee-track-ltr flex items-center gap-6 whitespace-nowrap font-mono text-xs font-extrabold uppercase tracking-[0.12em] hover:[animation-play-state:paused] sm:text-sm lg:gap-8 lg:text-[15px] lg:tracking-[0.14em]">
          <div className="flex items-center gap-6 pr-6 lg:gap-8 lg:pr-8">
            {[0, 1].map((idx) => (
              <button
                key={`quote-a-${idx}`}
                type="button"
                onClick={() => setShowQuotationModal(true)}
                className="utopia-ticker-blink inline-flex cursor-pointer items-center gap-3 text-left text-[#fffaf1] no-underline drop-shadow-[0_1px_2px_rgba(24,17,15,0.35)] hover:no-underline sm:gap-4"
              >
                <span className="rounded-full bg-[#18110f] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.18em] text-[#f5b841] sm:px-3">
                  Notice
                </span>
                <span>{QUOTATION_NOTICE_TEXT}</span>
                <span aria-hidden="true" className="ml-1 sm:ml-2">
                  ✦
                </span>
              </button>
            ))}
          </div>
          <div aria-hidden="true" className="flex items-center gap-6 pr-6 lg:gap-8 lg:pr-8">
            {[0, 1].map((idx) => (
              <button
                key={`quote-b-${idx}`}
                type="button"
                onClick={() => setShowQuotationModal(true)}
                tabIndex={-1}
                className="utopia-ticker-blink inline-flex cursor-pointer items-center gap-3 text-left text-[#fffaf1] no-underline drop-shadow-[0_1px_2px_rgba(24,17,15,0.35)] hover:no-underline sm:gap-4"
              >
                <span className="rounded-full bg-[#18110f] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.18em] text-[#f5b841] sm:px-3">
                  Notice
                </span>
                <span>{QUOTATION_NOTICE_TEXT}</span>
                <span className="ml-1 sm:ml-2">✦</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {showQuotationModal &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={PRODUCTION_QUOTATION.title}
            data-lenis-prevent
            onClick={() => setShowQuotationModal(false)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#18110f]/75 p-3 backdrop-blur-md sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[2rem]"
            >
              <ProductionQuotationCard
                onClose={() => setShowQuotationModal(false)}
                showDedicatedPageLink
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
