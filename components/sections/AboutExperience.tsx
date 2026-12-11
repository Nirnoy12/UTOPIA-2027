"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin, Plus } from "lucide-react";
import { AboutActs } from "@/components/sections/AboutActs";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import { MOTION_TOKENS, splitReveal, useDeviceCapabilities } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS, getExternalLinkProps } from "@/lib/utils";

const HERO_SLIDES = [
  {
    id: "transform",
    tagline: "Transform campus, keep the spirit.",
    image: "/images/art/hero-courtyard.jpg",
    location: "Main Courtyard · Noon",
  },
  {
    id: "gather",
    tagline: "Celebrate rhythm rather than silence.",
    image: "/images/art/baithak-dusk.jpg",
    location: "Amphitheatre Steps · Dusk",
  },
  {
    id: "ignite",
    tagline: "Gather where culture comes alive.",
    image: "/images/art/dance-nritya.jpg",
    location: "Floodlit Main Stage · Night",
  },
] as const;

const FEATURED_STAGES = [
  {
    id: "movement",
    title: "Movement & Silk",
    tag: "DANCE",
    location: "Amphitheatre",
    image: "/images/art/dance-nritya.jpg",
    href: "/events",
  },
  {
    id: "acoustics",
    title: "Electric Acoustics",
    tag: "MUSIC",
    location: "Main Stage",
    image: "/images/art/music-alaap.jpg",
    href: "/events",
  },
  {
    id: "handloom",
    title: "Handloom & Theatre",
    tag: "CRAFT & STAGE",
    location: "Courtyard Lawn",
    image: "/images/art/gallery-craft.jpg",
    href: "/gallery",
  },
  {
    id: "baithak",
    title: "Twilight Baithak",
    tag: "ACOUSTIC",
    location: "Stone Steps",
    image: "/images/art/baithak-dusk.jpg",
    href: "/schedule",
  },
  {
    id: "pavilions",
    title: "Partner Pavilions",
    tag: "SPONSORS",
    location: "Central Plaza",
    image: "/images/art/sponsor-stage.jpg",
    href: "/sponsors",
  },
] as const;

const DISCIPLINES = [
  {
    id: "dhol",
    title: "Dhol & Courtyard",
    image: "/images/art/hero-courtyard.jpg",
    detail:
      "Hand-painted toran banners, brass ensembles, and dhol processions announce the opening morning across every campus walkway.",
  },
  {
    id: "baithak",
    title: "Acoustic Baithaks",
    image: "/images/art/baithak-dusk.jpg",
    detail:
      "As afternoon turns golden, classical ragas, indie guitar sets, and spoken-word ensembles gather hundreds around warm lantern steps.",
  },
  {
    id: "cyphers",
    title: "Dance Battles & Cyphers",
    image: "/images/art/dance-cypher.jpg",
    detail:
      "Visiting college crews face off under floodlights with high-voltage choreography and raw street cyphers.",
  },
  {
    id: "fashion",
    title: "Fashion & Street Theatre",
    image: "/images/art/fashion-vastra.jpg",
    detail:
      "Sculptural handloom runways and zero-mic nukkad natak circles bring bold student craft directly to the packed courtyard steps.",
  },
  {
    id: "partners",
    title: "Brand Activations",
    image: "/images/art/sponsor-stage.jpg",
    detail:
      "Curated sampling booths, stage integrations, and experiential installations connecting youth-first brands with the campus crowd.",
  },
] as const;

const VOICES = [
  {
    id: "voice-1",
    quote:
      "Every winter UTOPIA transforms concrete steps into a living amphitheatre. Walking out with visiting college crews cheering in unison is a feeling our performers carry long after graduation.",
    author: "Cultural Contingent Lead",
    org: "Inter-College Dance Collective",
  },
  {
    id: "voice-2",
    quote:
      "The transition from golden-hour acoustic baithaks to midnight main-stage sets gives sponsors and audiences genuine connection—far beyond banners on a wall.",
    author: "Partnerships Director",
    org: "Previous Brand Coalition",
  },
  {
    id: "voice-3",
    quote:
      "Rigour in production, warmth in hospitality, and unmistakable student craft. UTOPIA sets the bar for winter campus culture across the city.",
    author: "Festival Core Committee",
    org: "MCKV Institute of Engineering",
  },
] as const;

const EDITORIAL_STORIES = [
  {
    id: "story-1",
    category: "STAGE",
    title: "Hand-Painted Banners & Courtyard Architecture",
    meta: "2 min read · Tradition Meets Tomorrow",
    image: "/images/art/gallery-craft.jpg",
    href: "/gallery",
  },
  {
    id: "story-2",
    category: "FASHION",
    title: "Vastra Runway: Student Craft Meets Spotlight",
    meta: "3 min read · 2027 Preview",
    image: "/images/art/fashion-vastra.jpg",
    href: "/events",
  },
  {
    id: "story-3",
    category: "THEATRE",
    title: "Chalk-Ring Street Theatre in the Packed Quad",
    meta: "2 min read · Open-Air Stages",
    image: "/images/art/gallery-theatre.jpg",
    href: "/schedule",
  },
] as const;

export function AboutExperience() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const heroWrapperRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroWrapperRef,
    offset: ["start start", "end start"],
  });

  const heroClipPath = useTransform(
    heroScrollProgress,
    [0, 0.16, 0.34, 0.48],
    [
      "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      "polygon(12% 0%, 88% 0%, 50% 92%, 50% 92%)",
      "polygon(34% 18%, 66% 18%, 50% 68%, 50% 68%)",
      "polygon(50% 44%, 50% 44%, 50% 44%, 50% 44%)",
    ]
  );
  const heroMediaScale = useTransform(heroScrollProgress, [0, 0.48], [1, 1.24]);
  const heroContentOpacity = useTransform(heroScrollProgress, [0, 0.24], [1, 0]);
  const heroContentScale = useTransform(heroScrollProgress, [0, 0.28], [1, 0.92]);
  const chronicleY = useTransform(heroScrollProgress, [0.22, 0.55], [48, 0]);
  const chronicleOpacity = useTransform(heroScrollProgress, [0.2, 0.46], [0, 1]);

  const [slideIdx, setSlideIdx] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeDiscIdx, setActiveDiscIdx] = useState(0);
  const [voiceIdx, setVoiceIdx] = useState(0);

  // Auto-advance hero slideshow like pda.archi
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || !headlineRef.current) return;
    const split = splitReveal(headlineRef.current, { duration: 0.85, stagger: 0.045 });
    return () => {
      split?.revert();
    };
  }, [prefersReducedMotion]);

  const currentSlide = HERO_SLIDES[slideIdx];
  const currentStage = FEATURED_STAGES[activeStageIdx];
  const currentDisc = DISCIPLINES[activeDiscIdx];
  const currentVoice = VOICES[voiceIdx];

  return (
    <div className="overflow-x-clip">
      <RouteIntro variant="focus-pull" chapterCode="01b" label="Living Chronicle" />

      {/* ================================================================= */}
      {/* 1. FULL-VIEWPORT HERO SLIDESHOW (PDA-style split lockup + tagline) */}
      {/* ================================================================= */}
      <div
        ref={heroWrapperRef}
        className={cn(
          "relative bg-[#EBEAE6]",
          prefersReducedMotion ? "h-auto" : "h-[155svh]"
        )}
      >
        <section
          className={cn(
            "flex h-[100svh] min-h-[640px] w-full flex-col justify-between overflow-hidden bg-[#EBEAE6] text-[#F5F4F0]",
            prefersReducedMotion ? "relative" : "sticky top-0"
          )}
        >
          <motion.div
            style={prefersReducedMotion ? undefined : { clipPath: heroClipPath }}
            className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0B0B0C] will-change-[clip-path]"
          >
            <motion.div
              style={prefersReducedMotion ? undefined : { scale: heroMediaScale }}
              className="pointer-events-none absolute inset-0 will-change-transform"
            >
              <AnimatePresence mode="sync">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-0"
                >
                  <Image
                    src={currentSlide.image}
                    alt={currentSlide.tagline}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(11,11,12,0.52) 0%, rgba(11,11,12,0.22) 45%, rgba(11,11,12,0.78) 100%)",
                    }}
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Top spacer for floating transparent navbar */}
            <div className="relative z-10 h-20" />

            {/* Center Wide-Tracked Horizontal Split Band ("Partners & Dalous Architecture" style) */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { opacity: heroContentOpacity, scale: heroContentScale }
              }
              className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-8 lg:px-12"
            >
              <div className="grid grid-cols-2 items-center gap-4 text-xs font-medium tracking-[0.14em] text-[#F5F4F0]/90 sm:grid-cols-4 sm:text-sm">
                <span>UTOPIA</span>
                <span className="text-right sm:text-center">2027</span>
                <span className="hidden text-center sm:block">Culture &amp; Sound</span>
                <span className="hidden text-right sm:block">Campus Festival</span>
              </div>
            </motion.div>

            {/* Bottom Bar: Left Slide Selectors + Right Oversized Tagline & Discover Link */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { opacity: heroContentOpacity, scale: heroContentScale }
              }
              className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col justify-between gap-6 px-4 pb-8 sm:flex-row sm:items-end sm:px-8 sm:pb-12 lg:px-12"
            >
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Show slide ${idx + 1}: ${slide.tagline}`}
                    aria-pressed={idx === slideIdx}
                    className={cn(
                      "flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-all",
                      idx === slideIdx
                        ? "border-[#F5F4F0] bg-[#F5F4F0] text-[#0B0B0C]"
                        : "border-[#F5F4F0]/30 bg-[#0B0B0C]/40 text-[#F5F4F0]/75 hover:border-[#F5F4F0]/70"
                    )}
                  >
                    <span>0{idx + 1}</span>
                  </button>
                ))}
                <span className="ml-2 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F4F0]/70 md:inline">
                  {currentSlide.location}
                </span>
              </div>

              <div className="max-w-xl sm:text-right">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentSlide.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease: MOTION_TOKENS.easings.enter }}
                    className="font-display text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-[#F5F4F0] sm:text-5xl lg:text-6xl"
                  >
                    {currentSlide.tagline}
                  </motion.p>
                </AnimatePresence>

                <a
                  href="#chronicle"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#F5F4F0]/90 transition-colors hover:text-highlight"
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F5F4F0]" aria-hidden="true" />
                  Discover
                </a>
              </div>
            </motion.div>
          </motion.div>
        </section>
      </div>

      {/* ================================================================= */}
      {/* 2. WARM STONE EDITORIAL INTRO ("Re-Architecture" 3-col layout)    */}
      {/* ================================================================= */}
      <section id="chronicle" className="relative z-10 bg-[#EBEAE6] py-20 text-[#141414] sm:py-28">
        <motion.div
          style={prefersReducedMotion ? undefined : { y: chronicleY, opacity: chronicleOpacity }}
          className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12"
        >
          <h1
            ref={headlineRef}
            className="max-w-6xl font-display font-bold leading-[0.98] tracking-[-0.04em] text-[#141414]"
            style={{ fontSize: "clamp(2.25rem, 5.1vw, 4.75rem)" }}
          >
            {SITE_CONFIG.name}, the annual cultural festival of MCKV Institute of Engineering uniting campuses across two electric winter days.
          </h1>

          <div className="mt-16 grid gap-10 border-t border-[#141414]/15 pt-10 md:grid-cols-12">
            <div className="md:col-span-3">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#141414]/70">
                {SITE_CONFIG.about.eyebrow}
              </p>
            </div>

            <div className="space-y-1.5 text-sm leading-relaxed text-[#141414]/85 md:col-span-3">
              <p className="font-medium text-[#141414]">{SITE_CONFIG.hostInstitute}</p>
              <p>{SITE_CONFIG.dateLabel}</p>
              <p>{SITE_CONFIG.venueAddress}</p>
              <a
                href={SITE_CONFIG.mapsUrl}
                {...EXTERNAL_LINK_PROPS}
                className="inline-flex items-center gap-1 pt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-accent transition-colors hover:text-[#141414]"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Google Maps
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <div className="space-y-5 text-sm leading-relaxed text-[#141414]/80 sm:text-base md:col-span-6">
              <p>{SITE_CONFIG.about.body}</p>
              <p>
                Our conviction: a winter campus festival holds a rhythm of its own—built from morning dhol processions, hand-painted banners, dusk baithaks on concrete steps, and floodlit midnight dance battles.
              </p>
              <div className="pt-2">
                <a
                  href="#acts-stage"
                  className="group inline-flex items-center gap-3 text-sm font-medium text-[#141414] transition-colors hover:text-accent"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#141414]/35 transition-transform group-hover:translate-x-0.5 group-hover:border-[#141414]">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  Explore the 3 acts below
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-5 border-t border-[#141414]/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_CONFIG.stats.map((stat) => (
              <div
                key={stat.id}
                className="rounded-sm border border-[#141414]/15 bg-[#F5F4F0] p-6 sm:p-7"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                  {stat.label}
                </p>
                <p className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#141414] sm:text-4xl">
                  {stat.displayValue}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#141414]/70">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ================================================================= */}
      {/* 3. 3D ROTATING 3-VIDEO STAGE (Noon / Dusk / Night Dummy Videos)   */}
      {/* ================================================================= */}
      <div id="acts-stage">
        <AboutActs />
      </div>

      {/* ================================================================= */}
      {/* 4. HAIRLINE INTERACTIVE SHOWCASE LIST ("Featured Projects" style) */}
      {/* ================================================================= */}
      <section className="bg-[#EBEAE6] py-20 text-[#141414] sm:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="mb-10 flex items-end justify-between border-b border-[#141414]/15 pb-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#141414]/65">
                Featured Stages &amp; Chapters
              </p>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#141414]/55">
                0{activeStageIdx + 1} / 0{FEATURED_STAGES.length}
              </span>
            </div>
          </ScrollReveal>

          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Left Hairline Interactive Rows */}
            <div className="lg:col-span-7">
              <ul className="divide-y divide-[#141414]/15 border-b border-[#141414]/15">
                {FEATURED_STAGES.map((stage, idx) => {
                  const active = idx === activeStageIdx;
                  return (
                    <li key={stage.id}>
                      <TransitionLink
                        href={stage.href}
                        onMouseEnter={() => setActiveStageIdx(idx)}
                        onFocus={() => setActiveStageIdx(idx)}
                        data-cursor="view"
                        className="group flex flex-wrap items-center justify-between gap-3 py-6 transition-all"
                      >
                        <div className="flex items-center gap-4">
                          <span
                            className={cn(
                              "font-mono text-[11px] transition-colors",
                              active ? "text-accent" : "text-[#141414]/45"
                            )}
                          >
                            0{idx + 1}
                          </span>
                          <span
                            className={cn(
                              "font-display text-2xl font-semibold tracking-tight transition-transform duration-300 sm:text-3xl",
                              active ? "translate-x-2 text-[#141414]" : "text-[#141414]/75"
                            )}
                          >
                            {stage.title}
                          </span>
                        </div>

                        <div className="flex items-center gap-4 sm:gap-8">
                          <span className="rounded-full border border-[#141414]/20 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#141414]/70">
                            {stage.tag}
                          </span>
                          <span className="w-28 text-right text-xs text-[#141414]/70 sm:text-sm">
                            {stage.location}
                          </span>
                        </div>
                      </TransitionLink>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8">
                <TransitionLink
                  href="/events"
                  className="group inline-flex items-center gap-3 text-sm font-medium text-[#141414] transition-colors hover:text-accent"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#141414]/35 transition-transform group-hover:translate-x-0.5 group-hover:border-[#141414]">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  All events &amp; competitions
                </TransitionLink>
              </div>
            </div>

            {/* Right Sticky Editorial Preview Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#141414]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStage.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: MOTION_TOKENS.easings.enter }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={currentStage.image}
                      alt={currentStage.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. HIGH-CONTRAST DARK CRAFT & DISCIPLINES ("Expertise" band)      */}
      {/* ================================================================= */}
      <section className="bg-[#0B0B0C] py-24 text-[#F5F4F0] sm:py-32">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
          <ScrollReveal>
            <h2
              className="max-w-5xl font-display font-bold leading-[1.02] tracking-[-0.04em] text-[#F5F4F0]"
              style={{ fontSize: "clamp(2rem, 4.4vw, 4rem)" }}
            >
              Acoustic baithaks, street theatre, live sound: discover the experiences we bring to winter campus culture.
            </h2>
          </ScrollReveal>

          <div className="mt-16 grid items-start gap-12 lg:grid-cols-12">
            {/* Left Square/Vertical Preview Image */}
            <div className="lg:col-span-4">
              <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-sm bg-[#161618]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentDisc.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: MOTION_TOKENS.easings.enter }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={currentDisc.image}
                      alt={currentDisc.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 32vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right Interactive + Discipline Rows */}
            <div className="lg:col-span-8">
              <div className="divide-y divide-[#F5F4F0]/20 border-y border-[#F5F4F0]/20">
                {DISCIPLINES.map((disc, idx) => {
                  const open = idx === activeDiscIdx;
                  return (
                    <div key={disc.id} className="py-5">
                      <button
                        type="button"
                        onClick={() => setActiveDiscIdx(idx)}
                        onMouseEnter={() => setActiveDiscIdx(idx)}
                        aria-expanded={open}
                        className="flex w-full items-center justify-between gap-4 text-left"
                      >
                        <span
                          className={cn(
                            "font-display text-2xl font-semibold tracking-tight transition-colors sm:text-4xl",
                            open ? "text-[#F5F4F0]" : "text-[#F5F4F0]/65 hover:text-[#F5F4F0]"
                          )}
                        >
                          {disc.title}
                        </span>
                        <span
                          className={cn(
                            "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F5F4F0]/25 transition-transform duration-300",
                            open && "rotate-45 border-[#F5F4F0] bg-[#F5F4F0] text-[#0B0B0C]"
                          )}
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: MOTION_TOKENS.easings.enter }}
                            className="overflow-hidden"
                          >
                            <p className="max-w-2xl pt-3 text-sm leading-relaxed text-[#F5F4F0]/75 sm:text-base">
                              {disc.detail}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <TransitionLink
                  href="/sponsors"
                  className="group inline-flex items-center gap-3 text-sm font-medium text-[#F5F4F0] transition-colors hover:text-highlight"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F4F0]/40 transition-transform group-hover:translate-x-0.5 group-hover:border-[#F5F4F0]">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  Discover sponsorship tiers
                </TransitionLink>

                <a
                  href={SPONSOR_FORM_URL}
                  {...getExternalLinkProps(SPONSOR_FORM_URL)}
                  className="rounded-full bg-[#F5F4F0] px-5 py-2 text-xs font-semibold text-[#0B0B0C] transition-colors hover:bg-highlight"
                >
                  Become a Sponsor
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. WARM STONE TESTIMONIALS SLIDER ("01 — 03  Prev / Next")        */}
      {/* ================================================================= */}
      <section className="bg-[#EBEAE6] py-20 text-[#141414] sm:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="max-w-xs text-sm leading-relaxed text-[#141414]/80 sm:text-base">
                Visiting student collectives, cultural mentors, and brand partners return every winter to turn the campus into a shared live stage.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="flex items-center justify-between border-b border-[#141414]/15 pb-4 font-mono text-xs uppercase tracking-[0.16em]">
                <span>
                  0{voiceIdx + 1} — 0{VOICES.length}
                </span>
                <div className="flex items-center gap-5">
                  <button
                    type="button"
                    onClick={() =>
                      setVoiceIdx((prev) => (prev - 1 + VOICES.length) % VOICES.length)
                    }
                    className="text-[#141414]/65 transition-colors hover:text-[#141414]"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setVoiceIdx((prev) => (prev + 1) % VOICES.length)}
                    className="text-[#141414] transition-colors hover:text-accent"
                  >
                    Next
                  </button>
                </div>
              </div>

              <div className="pt-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentVoice.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: MOTION_TOKENS.easings.enter }}
                    className="space-y-8"
                  >
                    <blockquote
                      className="font-display font-semibold leading-[1.12] tracking-[-0.025em] text-[#141414]"
                      style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)" }}
                    >
                      “{currentVoice.quote}”
                    </blockquote>

                    <div>
                      <p className="text-sm font-semibold text-[#141414]">
                        {currentVoice.author}
                      </p>
                      <p className="text-xs text-[#141414]/65">{currentVoice.org}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. EDITORIAL HIGHLIGHTS GRID ("Our news" style) + TBA             */}
      {/* ================================================================= */}
      <section className="border-t border-[#141414]/15 bg-[#EBEAE6] py-20 text-[#141414] sm:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] sm:text-6xl">
              Festival Notes
            </h2>
            <TransitionLink
              href="/gallery"
              className="group inline-flex items-center gap-3 text-sm font-medium text-[#141414] transition-colors hover:text-accent"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#141414]/35 transition-transform group-hover:translate-x-0.5 group-hover:border-[#141414]">
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              Open full gallery
            </TransitionLink>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {EDITORIAL_STORIES.map((story) => (
              <TransitionLink
                key={story.id}
                href={story.href}
                data-cursor="view"
                className="group block space-y-4"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[#141414]">
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-enter group-hover:scale-105"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="inline-block rounded-full border border-[#141414]/25 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#141414]/75">
                    {story.category}
                  </span>
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#141414] transition-colors group-hover:text-accent">
                    {story.title}
                  </h3>
                  <p className="text-xs text-[#141414]/65">{story.meta}</p>
                </div>
              </TransitionLink>
            ))}
          </div>

          {/* Main Event Two Celebrity Headliners + Venue Directions Card */}
          <div className="mt-16 grid gap-6 lg:grid-cols-12">
            <div className="grid gap-4 rounded-sm border border-[#141414]/15 bg-[#F5F4F0] p-6 sm:grid-cols-2 lg:col-span-8">
              {SITE_CONFIG.headliners.map((artist) => (
                <div key={artist.night} className="space-y-2 border-l-2 border-accent pl-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                    {artist.night} · {artist.time}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#141414]">
                    {artist.artist}
                  </h3>
                  <p className="text-xs font-medium text-[#141414]/75">{artist.genre}</p>
                  <p className="text-xs text-[#141414]/60">{artist.stage}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-sm border border-[#141414]/20 bg-[#0B0B0C] p-6 text-[#F5F4F0] lg:col-span-4">
              <div className="space-y-2">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-highlight">
                  Campus Venue
                </p>
                <p className="font-display text-lg font-bold">{SITE_CONFIG.hostInstitute}</p>
                <p className="text-xs leading-relaxed text-[#F5F4F0]/75">
                  {SITE_CONFIG.venueAddress}
                </p>
              </div>
              <a
                href={SITE_CONFIG.mapsUrl}
                {...EXTERNAL_LINK_PROPS}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F4F0] px-4 py-2.5 text-xs font-semibold text-[#0B0B0C] transition-colors hover:bg-highlight"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Open Campus on Google Maps
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
