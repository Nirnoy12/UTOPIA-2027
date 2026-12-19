"use client";

import Image from "next/image";
import { PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Flame,
  Sparkles,
} from "lucide-react";
import { Button, TransitionLink } from "@/components/ui";
import {
  EVENTS_DATA,
  FLIGHT_OF_FEET_PARTS,
  L_ALLURE_DETAILS,
  MUSIC_SHARED_LINKS,
} from "@/data/events";
import { HOME_SPONSORS, SPONSORS_PATH, type HomeSponsorLogo } from "@/data/site";
import { useDeviceCapabilities } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const MYSTERY_ATTRACTIONS = [
  {
    id: "day-1-attraction",
    dayLabel: "Day 01 · 29 Jan 2027",
    categoryLabel: "Guest Artist",
    title: "Artist Announcing Soon",
    subtitle: "One Guest Artist · Identity Undisclosed",
    image: "/images/art/artist-day1-silhouette.jpg",
    alt: "Day 01 guest artist silhouette",
    accentHex: "#d9381e",
  },
  {
    id: "day-2-attraction",
    dayLabel: "Day 02 · 30 Jan 2027",
    categoryLabel: "Band & DJ",
    title: "Band & DJ Announcing Soon",
    subtitle: "One Musical Band & One DJ · Identities Undisclosed",
    image: "/images/art/artist-day2-silhouette.jpg",
    alt: "Day 02 band and DJ silhouette",
    accentHex: "#f5b841",
  },
] as const;

const COMPETITIONS = EVENTS_DATA.filter((event) => event.dayTrack !== "day-2");
const LIVE_AUDITION_SLUGS = new Set([
  "octet",
  "flight-of-feet",
  "l-allure",
  "band-performance",
]);
const INITIAL_SPOTLIGHT_INDEX = Math.max(
  0,
  COMPETITIONS.findIndex((event) => event.slug === "flight-of-feet")
);
const CYCLE_INTERVAL_MS = 3000;

function LineupReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    if (!isDesktopPointer || prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".attraction-card", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isDesktopPointer, prefersReducedMotion]);

  const handleSpotlightMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (!isDesktopPointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.round(((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100);
    const yPct = Math.round(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100);
    e.currentTarget.style.setProperty("--spot-x", `${xPct}%`);
    e.currentTarget.style.setProperty("--spot-y", `${yPct}%`);
  };

  return (
    <section
      id="ch-03"
      ref={sectionRef}
      aria-label="Major live attractions announcing soon"
      className="relative overflow-x-clip bg-bg py-14 text-[#18110f] sm:py-20 lg:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-24 top-1/4 h-[440px] w-[440px] rounded-full opacity-80 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(230,59,34,0.22), transparent 72%)" }}
        />
        <div
          className="absolute -right-24 bottom-1/4 h-[440px] w-[440px] rounded-full opacity-85 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(245,184,65,0.28), transparent 72%)" }}
        />
        <div className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#18110f]/[0.07] lg:h-[760px] lg:w-[760px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-col items-center justify-between gap-4 border-b border-[#18110f]/15 pb-5 text-center sm:mb-10 sm:flex-row sm:items-end sm:text-left">
          <h2
            className="font-display font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[#18110f]"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4.4rem)" }}
          >
            Major Live Attractions
          </h2>

          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fcf6ea] shadow-[0_8px_22px_rgba(217,56,30,0.28)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Announcing Soon
          </span>
        </div>

        <div className="grid auto-rows-fr gap-7 md:grid-cols-2">
          {MYSTERY_ATTRACTIONS.map((item) => (
            <div
              key={item.id}
              onPointerMove={handleSpotlightMove}
              className="attraction-card group relative flex aspect-[4/5] h-full w-full flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-[#f5b841]/45 bg-[#1b1514] p-6 shadow-[0_24px_60px_rgba(24,17,15,0.26)] transition-all duration-500 hover:border-[#f5b841] hover:shadow-[0_28px_65px_rgba(217,56,30,0.34)] sm:aspect-[3/4] sm:max-h-[560px] sm:p-8"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-500 group-hover:opacity-95"
                style={{
                  backgroundImage: `radial-gradient(circle at var(--spot-x, 50%) var(--spot-y, 35%), ${item.accentHex}45 0%, transparent 55%)`,
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#130d0c] via-[#130d0c]/20 to-[#130d0c]/45"
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="rounded-full border border-[#f5b841]/55 bg-[#1b1514]/85 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#f5b841] backdrop-blur-md">
                  {item.dayLabel}
                </span>
                <span className="rounded-full bg-gradient-to-r from-[#d9381e] to-[#f5a832] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#fcf6ea]">
                  {item.categoryLabel}
                </span>
              </div>

              <div className="relative z-10 border-t border-[#fcf6ea]/18 pt-4">
                <p className="font-display text-2xl font-bold tracking-tight text-[#fcf6ea] sm:text-3xl">
                  {item.title}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#fcf6ea]/80">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SponsorLogoTile({ sponsor }: { sponsor: HomeSponsorLogo }) {
  const cardBody = (
    <div className="group flex h-36 w-64 shrink-0 flex-col items-center justify-between rounded-2xl border border-[#f5b841]/30 bg-white px-4 py-3.5 shadow-[0_12px_30px_rgba(0,0,0,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#f5b841] sm:h-40 sm:w-80">
      {sponsor.logo ? (
        <>
          <div className="relative h-24 w-full sm:h-28">
            <Image
              src={sponsor.logo}
              alt={`${sponsor.name} sponsor logo`}
              fill
              sizes="320px"
              className="object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <span className="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#18110f]">
            {sponsor.name}
          </span>
        </>
      ) : (
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#18110f]">
          {sponsor.name}
        </span>
      )}
    </div>
  );

  if (sponsor.href) {
    return (
      <a href={sponsor.href} {...EXTERNAL_LINK_PROPS} aria-label={sponsor.name} className="block focus-visible:outline-none">
        {cardBody}
      </a>
    );
  }

  return cardBody;
}

function HomeSponsorMarquee() {
  if (HOME_SPONSORS.length === 0) return null;
  const repeatedSponsors = [...HOME_SPONSORS, ...HOME_SPONSORS];

  return (
    <div className="mt-10 rounded-[2rem] border-2 border-[#f5b841]/35 bg-[#1b1514] py-7 shadow-[0_26px_65px_rgba(24,17,15,0.28)] sm:py-9">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f5b841]/45 bg-[#f5b841]/15 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5b841]">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          Previous Year Sponsors · Open For 2K27 Partnerships
        </span>
        <TransitionLink
          href={SPONSORS_PATH}
          className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#fcf6ea] transition-colors hover:text-[#f5b841]"
        >
          Partner With UTOPIA 2K27
          <ArrowUpRight className="h-3.5 w-3.5 text-[#f5b841]" aria-hidden="true" />
        </TransitionLink>
      </div>

      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#1b1514] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#1b1514] to-transparent sm:w-20"
        />

        <div className="sponsor-marquee-auto flex items-center gap-4 px-2 lg:gap-5 lg:px-2.5">
          <div className="flex items-center gap-4 lg:gap-5">
            {repeatedSponsors.map((sponsor, idx) => (
              <SponsorLogoTile key={`${sponsor.id}-${idx}`} sponsor={sponsor} />
            ))}
          </div>
          <div aria-hidden="true" className="flex items-center gap-4 lg:gap-5">
            {repeatedSponsors.map((sponsor, idx) => (
              <SponsorLogoTile key={`dup-${sponsor.id}-${idx}`} sponsor={sponsor} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function HomeShowcase() {
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();
  const [activeIdx, setActiveIdx] = useState(INITIAL_SPOTLIGHT_INDEX);
  const [isPaused, setIsPaused] = useState(false);

  const noMobileMotion = !isDesktopPointer || prefersReducedMotion;

  useEffect(() => {
    if (isPaused || noMobileMotion || COMPETITIONS.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % COMPETITIONS.length);
    }, CYCLE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, noMobileMotion]);

  const activeEvent = COMPETITIONS[activeIdx] ?? COMPETITIONS[0];
  const isFlightActive = activeEvent?.slug === "flight-of-feet";
  const isLAllureActive = activeEvent?.slug === "l-allure";
  const isMusicEventActive =
    activeEvent?.slug === "octet" || activeEvent?.slug === "band-performance";

  const stepSpotlight = (delta: -1 | 1) => {
    if (COMPETITIONS.length === 0) return;
    setActiveIdx((prev) => (prev + delta + COMPETITIONS.length) % COMPETITIONS.length);
  };

  const handleCardSpotlight = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDesktopPointer || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.round(((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100);
    const yPct = Math.round(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100);
    e.currentTarget.style.setProperty("--spot-x", `${xPct}%`);
    e.currentTarget.style.setProperty("--spot-y", `${yPct}%`);
  };

  return (
    <div className="relative z-10 overflow-x-clip">
      <LineupReveal />

      <section
        id="ch-04"
        className="relative overflow-hidden border-t border-[#18110f]/15 bg-bg py-14 text-[#18110f] sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/4 h-[400px] w-[400px] rounded-full opacity-75 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(230,59,34,0.2), transparent 72%)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-1/4 h-[420px] w-[420px] rounded-full opacity-80 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(245,184,65,0.28), transparent 72%)" }}
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={noMobileMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={noMobileMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={noMobileMotion ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center space-y-5 text-center lg:col-span-5 lg:items-start lg:text-left"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-[#1b1514] px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5b841] shadow-[0_8px_22px_rgba(24,17,15,0.18)]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d9381e] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d9381e]" />
                </span>
                Competitions &amp; Live Registrations
              </span>

              <h2 className="font-display text-3xl font-extrabold uppercase leading-[0.9] tracking-[-0.03em] text-[#18110f] sm:text-5xl">
                Visit Our Events
              </h2>

              <div className="pt-1">
                <Button
                  href="/events"
                  variant="primary"
                  size="lg"
                  magnetic
                  cursorMode="view"
                  className="!rounded-full !border-0 !bg-gradient-to-r !from-[#d9381e] !via-[#eb5e28] !to-[#f5a832] !px-8 !py-4 !text-sm !font-extrabold !text-[#fcf6ea] shadow-[0_14px_34px_rgba(217,56,30,0.34)] transition-transform duration-300 hover:-translate-y-0.5 hover:scale-[1.02]"
                >
                  Go To Events Page
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </motion.div>

            {activeEvent && (
              <motion.div
                initial={noMobileMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={noMobileMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={noMobileMotion ? { duration: 0 } : { duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                onPointerMove={handleCardSpotlight}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onFocusCapture={() => setIsPaused(true)}
                onBlurCapture={() => setIsPaused(false)}
                className="group relative overflow-hidden rounded-[2rem] border-2 border-[#f5b841]/45 bg-[#1b1514] p-5 text-[#fcf6ea] shadow-[0_26px_65px_rgba(24,17,15,0.28)] transition-colors duration-300 sm:p-7 lg:col-span-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    backgroundImage:
                      "radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(245,184,65,0.2), transparent 72%)",
                  }}
                />

                <div className="relative z-10 mb-5 flex items-center justify-between gap-2 border-b border-[#fcf6ea]/14 pb-3 font-mono text-[10px] uppercase tracking-[0.18em]">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#f5b841]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#f5b841]" aria-hidden="true" />
                    0{activeIdx + 1} / 0{COMPETITIONS.length} ·{" "}
                    {activeEvent.dayTrack === "offstage" ? "Off-Stage" : "On-Stage"}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => stepSpotlight(-1)}
                      aria-label="Previous featured competition"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 text-[#fcf6ea] transition-colors hover:border-[#f5b841] hover:text-[#f5b841]"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepSpotlight(1)}
                      aria-label="Next featured competition"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 text-[#fcf6ea] transition-colors hover:border-[#f5b841] hover:text-[#f5b841]"
                    >
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeEvent.id}
                    initial={noMobileMotion ? undefined : { opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={noMobileMotion ? undefined : { opacity: 0, x: -18 }}
                    transition={noMobileMotion ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 flex min-h-[142px] flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:text-left"
                  >
                    <TransitionLink
                      href={`/events/${activeEvent.slug}`}
                      aria-label={`Open ${activeEvent.title} event page`}
                      className="relative h-28 w-28 shrink-0 -rotate-2 overflow-hidden rounded-2xl border-2 border-[#f5b841]/45 bg-[#120d0c] shadow-[0_14px_32px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:rotate-0 group-hover:scale-[1.03] sm:h-32 sm:w-32"
                    >
                      <Image
                        src={activeEvent.image}
                        alt={`${activeEvent.title} preview`}
                        fill
                        sizes="128px"
                        className="object-cover"
                      />
                    </TransitionLink>

                    <div className="min-w-0 flex-1 space-y-3">
                      <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                        {isFlightActive ? (
                          <>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d9381e] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#fcf6ea]">
                              <Flame className="h-3 w-3 text-[#f5b841]" aria-hidden="true" />
                              Auditions Open
                            </span>
                            <span className="rounded-full border border-[#f5b841]/35 bg-[#f5b841]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f5b841]">
                              18 &amp; 21 Dec · C-401
                            </span>
                          </>
                        ) : isLAllureActive ? (
                          <>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d9381e] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#fcf6ea]">
                              <Flame className="h-3 w-3 text-[#f5b841]" aria-hidden="true" />
                              Auditions Open
                            </span>
                            <span className="rounded-full border border-[#f5b841]/35 bg-[#f5b841]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f5b841]">
                              Competitive · MCKVIE
                            </span>
                          </>
                        ) : isMusicEventActive ? (
                          <>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d9381e] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#fcf6ea]">
                              <Flame className="h-3 w-3 text-[#f5b841]" aria-hidden="true" />
                              Auditions Open
                            </span>
                            <span className="rounded-full border border-[#f5b841]/35 bg-[#f5b841]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f5b841]">
                              {activeEvent.slug === "octet"
                                ? "18 & 21 Dec · B-406 / B-412"
                                : "10-Min Video Audition"}
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="rounded-full border border-[#f5b841]/45 bg-[#f5b841]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#f5b841]">
                              {activeEvent.category}
                            </span>
                            <span className="rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#fcf6ea]/85">
                              {activeEvent.dateLabel}
                            </span>
                          </>
                        )}
                      </div>

                      <div>
                        <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#fcf6ea] sm:text-3xl">
                          {activeEvent.title}
                        </h3>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#fcf6ea]/75">
                          {activeEvent.subtitle}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-0.5 sm:justify-start">
                        {isFlightActive ? (
                          <>
                            {FLIGHT_OF_FEET_PARTS.map((part, idx) =>
                              part.verifiedRegistrationUrl ? (
                                <a
                                  key={part.id}
                                  href={part.verifiedRegistrationUrl}
                                  {...EXTERNAL_LINK_PROPS}
                                  className={cn(
                                    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-all duration-200 hover:-translate-y-0.5",
                                    idx === 0
                                      ? "bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] text-[#fcf6ea] shadow-[0_8px_22px_rgba(217,56,30,0.34)]"
                                      : "border border-[#fcf6ea]/30 bg-[#fcf6ea]/10 text-[#fcf6ea] hover:border-[#f5b841] hover:bg-[#f5b841] hover:text-[#18110f]"
                                  )}
                                >
                                  {part.id === "solo-duo" ? "Solo & Duo Reg" : "Group Dance Reg"}
                                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </a>
                              ) : null
                            )}

                            <TransitionLink
                              href="/events/flight-of-feet"
                              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#fcf6ea]/85 transition-colors hover:text-[#f5b841]"
                            >
                              Rules &amp; Details
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </TransitionLink>
                          </>
                        ) : isLAllureActive ? (
                          <>
                            <TransitionLink
                              href="/events/l-allure"
                              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#fcf6ea] shadow-[0_8px_22px_rgba(217,56,30,0.34)] transition-all duration-200 hover:-translate-y-0.5"
                            >
                              Register Now
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </TransitionLink>
                            <a
                              href={L_ALLURE_DETAILS.rulesUrl}
                              {...EXTERNAL_LINK_PROPS}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#fcf6ea]/30 bg-[#fcf6ea]/10 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#fcf6ea] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f5b841] hover:bg-[#f5b841] hover:text-[#18110f]"
                            >
                              Rules PDF
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </>
                        ) : isMusicEventActive ? (
                          <>
                            <TransitionLink
                              href={`/events/${activeEvent.slug}`}
                              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#fcf6ea] shadow-[0_8px_22px_rgba(217,56,30,0.34)] transition-all duration-200 hover:-translate-y-0.5"
                            >
                              Register Now
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </TransitionLink>
                            <a
                              href={MUSIC_SHARED_LINKS.whatsappUrl}
                              {...EXTERNAL_LINK_PROPS}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#fcf6ea]/30 bg-[#fcf6ea]/10 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#fcf6ea] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f5b841] hover:bg-[#f5b841] hover:text-[#18110f]"
                            >
                              WhatsApp Group
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </>
                        ) : (
                          <>
                            <TransitionLink
                              href={`/events/${activeEvent.slug}`}
                              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#fcf6ea] shadow-[0_8px_22px_rgba(217,56,30,0.3)] transition-all duration-200 hover:-translate-y-0.5"
                            >
                              View Event
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </TransitionLink>
                            <span className="rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#fcf6ea]/80">
                              Reg Announcing Soon
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="relative z-10 mt-5 h-[3px] w-full overflow-hidden rounded-full bg-[#fcf6ea]/12"
                >
                  {!noMobileMotion && !isPaused ? (
                    <motion.div
                      key={activeEvent.id}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: CYCLE_INTERVAL_MS / 1000, ease: "linear" }}
                      className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#d9381e] to-[#f5b841]"
                    />
                  ) : (
                    <div className="h-full w-full origin-left scale-x-100 rounded-full bg-[#f5b841]/70" />
                  )}
                </div>
              </motion.div>
            )}
          </div>

          <div className="mt-8 border-t border-[#18110f]/15 pt-6">
            <div className="mb-3.5 flex items-center justify-between gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#18110f]/75">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 text-[#d9381e]" aria-hidden="true" />
                {COMPETITIONS.length} Competitions
              </span>
              <span>On-Stage &amp; Off-Stage</span>
            </div>

            <div className="grid auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
              {COMPETITIONS.map((event, idx) => {
                const isLive = LIVE_AUDITION_SLUGS.has(event.slug);
                const isSelected = idx === activeIdx;
                return (
                  <motion.div
                    key={event.id}
                    className="h-full"
                    initial={noMobileMotion ? undefined : { opacity: 0, y: 12 }}
                    whileInView={noMobileMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={
                      noMobileMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.32,
                            delay: idx * 0.04,
                            ease: [0.22, 1, 0.36, 1],
                          }
                    }
                    whileHover={noMobileMotion ? undefined : { y: -3 }}
                    onMouseEnter={() => {
                      setActiveIdx(idx);
                      setIsPaused(true);
                    }}
                    onMouseLeave={() => setIsPaused(false)}
                  >
                    <TransitionLink
                      href={`/events/${event.slug}`}
                      data-cursor="view"
                      className={cn(
                        "group flex h-full min-h-[112px] flex-col justify-between rounded-2xl border p-3.5 transition-all duration-200",
                        isSelected
                          ? "border-[#f5b841] bg-[#1b1514] shadow-[0_16px_34px_rgba(217,56,30,0.28)]"
                          : isLive
                            ? "border-[#d9381e]/40 bg-[#fffaf1] shadow-[0_8px_20px_rgba(24,17,15,0.06)] hover:border-[#d9381e]"
                            : "border-[#18110f]/18 bg-[#fffaf1] hover:border-[#18110f]"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                        <span
                          className={
                            isSelected
                              ? "font-bold text-[#f5b841]"
                              : isLive
                                ? "font-bold text-[#d9381e]"
                                : "font-semibold text-[#18110f]/60"
                          }
                        >
                          0{idx + 1}
                        </span>
                        {isLive ? (
                          <span className="rounded-full bg-[#d9381e] px-2 py-0.5 text-[9px] font-bold text-[#fcf6ea]">
                            Live
                          </span>
                        ) : (
                          <ArrowUpRight
                            className={cn(
                              "h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                              isSelected ? "text-[#f5b841]" : "text-[#18110f]/60 group-hover:text-[#d9381e]"
                            )}
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      <div className="mt-3">
                        <p
                          className={cn(
                            "font-display text-sm font-bold uppercase leading-tight tracking-tight",
                            isSelected
                              ? "text-[#fcf6ea]"
                              : "text-[#18110f] group-hover:text-[#d9381e]"
                          )}
                        >
                          {event.title}
                        </p>
                        <p
                          className={cn(
                            "mt-0.5 truncate font-mono text-[9px] uppercase tracking-[0.14em]",
                            isSelected ? "text-[#fcf6ea]/70" : "text-[#18110f]/65"
                          )}
                        >
                          {event.category}
                        </p>
                      </div>
                    </TransitionLink>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        id="ch-06"
        className="relative overflow-hidden border-t border-[#18110f]/15 bg-bg py-16 text-[#18110f] sm:py-24 lg:py-28"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -left-24 top-1/3 h-[440px] w-[440px] rounded-full opacity-75 blur-[110px]"
            style={{ background: "radial-gradient(circle, rgba(230,59,34,0.2), transparent 72%)" }}
          />
          <div
            className="absolute -right-24 bottom-1/4 h-[440px] w-[440px] rounded-full opacity-80 blur-[110px]"
            style={{ background: "radial-gradient(circle, rgba(245,184,65,0.28), transparent 72%)" }}
          />
          <div className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#18110f]/[0.07] lg:h-[760px] lg:w-[760px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="text-center">
            <h2
              className="font-display font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[#18110f] lg:whitespace-nowrap"
              style={{ fontSize: "clamp(2rem, 5.1vw, 4.8rem)" }}
            >
              YOUR BRAND, <span className="text-[#d9381e]">CENTER STAGE.</span>
            </h2>
          </div>

          <HomeSponsorMarquee />

          <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
            <Button
              href={SPONSORS_PATH}
              variant="primary"
              size="lg"
              magnetic
              cursorMode="magnetic"
              className="!min-h-[60px] !rounded-full !border-0 !bg-gradient-to-r !from-[#d9381e] !via-[#eb5e28] !to-[#f5a832] !px-11 !py-4 !text-base !font-extrabold !tracking-wide !text-[#fcf6ea] shadow-[0_16px_38px_rgba(217,56,30,0.34)] transition-transform duration-300 hover:-translate-y-0.5 hover:scale-[1.03] sm:!px-14 sm:!text-lg"
            >
              Become a Sponsor
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Button>

            <Button
              href="/sponsors#event-sponsorship"
              variant="outline"
              size="lg"
              className="!rounded-full !border !border-[#18110f] !bg-[#1b1514] !px-7 !py-4 !font-bold !text-[#fcf6ea] shadow-[0_14px_30px_rgba(24,17,15,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:!border-[#d9381e] hover:!bg-[#d9381e]"
            >
              Explore Event Sponsorship
              <ArrowRight className="h-4 w-4 text-[#f5b841]" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
