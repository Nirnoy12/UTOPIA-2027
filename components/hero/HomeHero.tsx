"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowRight, ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { CountdownTimer } from "@/components/hero/CountdownTimer";
import { useMotionSystem } from "@/components/motion/MotionProvider";
import { useSkin } from "@/components/skins/SkinProvider";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import {
  counterOnBeat,
  useDeviceCapabilities,
} from "@/lib/motion";

const UniverseScene = dynamic(
  () => import("@/components/webgl/UniverseScene").then((mod) => mod.UniverseScene),
  { ssr: false }
);

const ROTATING_WORDS = ["MOVE", "RESONATE", "COLLIDE", "IGNITE"] as const;

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineLeftRef = useRef<HTMLHeadingElement>(null);
  const statRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [wordIdx, setWordIdx] = useState(0);
  const [webglReady, setWebglReady] = useState(false);

  const { preloaderDone, layers } = useMotionSystem();
  const { skin } = useSkin();
  const { isDesktopPointer, prefersReducedMotion, enableWebGL, capabilityTier } =
    useDeviceCapabilities();

  // Defer Three.js Universe Scene slightly until initial hydration/TBT settles
  useEffect(() => {
    if (!preloaderDone || !enableWebGL || !layers.webgl || capabilityTier !== "high") {
      setWebglReady(false);
      return;
    }
    const t = window.setTimeout(() => setWebglReady(true), 1100);
    return () => window.clearTimeout(t);
  }, [preloaderDone, enableWebGL, layers.webgl, capabilityTier]);

  // Kinetic vertical word carousel inside the split lockup
  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setWordIdx((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  // Subtle GPU lift without hiding H1/subcopy at opacity 0 (ensures zero clipped letters or slow LCP)
  useEffect(() => {
    if (!preloaderDone || prefersReducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 12,
        duration: 0.45,
        stagger: 0.05,
        ease: skin.motion.easings.gsapSettle,
        clearProps: "transform",
      });
    }, section);

    statRefs.current.forEach((node, idx) => {
      const stat = SITE_CONFIG.stats[idx];
      if (!node || !stat) return;
      cleanups.push(
        counterOnBeat(node, stat.value, {
          steps: isDesktopPointer ? 8 : 5,
          formatter: (v) =>
            `${stat.prefix ?? ""}${v.toLocaleString("en-IN")}${stat.suffix}`,
        })
      );
    });

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, [preloaderDone, prefersReducedMotion, isDesktopPointer, skin]);

  return (
    <section
      id="ch-01"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-[#070910] pb-12 pt-24 text-[#fcf6ea] sm:pb-16 sm:pt-28"
    >
      {/* Persistent Three.js Exhibition Field on High-Tier Desktop */}
      {webglReady && <UniverseScene />}

      {/* Atmospheric Twilight Courtyard Photo Layer + Monet/Premotio Lighting Veil */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/art/hero-courtyard.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-50 saturate-110 transition-opacity duration-700"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, rgba(12, 16, 30, 0.25) 0%, rgba(7, 9, 16, 0.72) 55%, rgba(7, 9, 16, 0.96) 100%)",
          }}
        />
      </div>

      {/* Main Split-Corner Editorial Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between px-4 sm:px-6 lg:px-10">
        {/* Top Metadata Horizon */}
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-3 border-b border-[#fcf6ea]/15 pb-4 text-[11px] uppercase tracking-[0.2em] text-[#fcf6ea]/75">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono text-highlight">01 / 05 · COURTYARD THRESHOLD</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-highlight" aria-hidden="true" />
              {SITE_CONFIG.dateLabel} (Tentative)
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono">
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            Venue: {SITE_CONFIG.venueShort} · {skin.label}
          </span>
        </div>

        {/* Diagonal Split Collision Headline (Premotio difference collision over 3D orbit) */}
        <div className="my-auto py-8 sm:py-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="hero-stagger mb-3 font-mono text-[11px] uppercase tracking-[0.24em] text-highlight">
                {SITE_CONFIG.hero.eyebrow}
              </p>
              <h1
                ref={headlineLeftRef}
                className="mix-difference-hero hero-stagger font-display font-extrabold uppercase leading-[0.94] tracking-[-0.04em]"
                style={{ fontSize: "clamp(3.2rem, 10.2vw, 8.8rem)" }}
              >
                <span className="block">{SITE_CONFIG.hero.headlineLines[0]}</span>
                <span className="block italic text-highlight">{SITE_CONFIG.hero.headlineLines[1]}</span>
              </h1>
            </div>

            <div className="hero-stagger lg:col-span-4 lg:pb-3 lg:text-right">
              <div className="inline-flex flex-col items-start lg:items-end">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#fcf6ea]/60">
                  Built For Stage Craft · Live Now To
                </span>
                <div className="marquee-word-mask mt-1 flex items-center gap-2 font-display text-3xl font-bold tracking-tight text-[#fcf6ea] sm:text-4xl">
                  <span>NOW MAKE IT</span>
                  <span className="inline-flex min-w-[9ch] items-center justify-center rounded-full border border-highlight/50 bg-highlight/15 px-4 py-0.5 text-highlight">
                    {ROTATING_WORDS[wordIdx]}
                  </span>
                </div>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#fcf6ea]/80 lg:ml-auto">
                {SITE_CONFIG.hero.subheadline}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Dock: Primary CTA + Countdown + Proof Row */}
        <div className="hero-stagger space-y-6 border-t border-[#fcf6ea]/15 pt-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="flex flex-wrap items-center gap-3 lg:col-span-7">
              <Button
                href={SPONSOR_FORM_URL}
                external
                variant="primary"
                size="lg"
                magnetic
                cursorMode="magnetic"
                className="!rounded-full !border-0 !bg-accent !px-7 !text-[#fcf6ea] shadow-[0_14px_34px_rgba(217,56,30,0.42)] hover:!bg-highlight hover:!text-[#07090f]"
              >
                {SITE_CONFIG.hero.primaryCta}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Button>

              <Button
                href="/events"
                variant="outline"
                size="lg"
                magnetic
                cursorMode="view"
                className="!rounded-full !border-[#fcf6ea]/25 !bg-[#0d111d]/75 !text-[#fcf6ea] backdrop-blur-md hover:!border-highlight hover:!text-highlight"
              >
                Explore Events
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                href="/gallery"
                variant="ghost"
                size="md"
                className="!rounded-full !text-[#fcf6ea]/75 hover:!bg-[#fcf6ea]/10 hover:!text-[#fcf6ea]"
              >
                Enter 3D Gallery
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>

            <div className="lg:col-span-5">
              <CountdownTimer targetISO={SITE_CONFIG.tentativeDateISO} surface="nocturne" />
            </div>
          </div>

          {/* Live Beat-Synced Festival Telemetry Strip */}
          <dl className="grid grid-cols-2 gap-4 pt-2 sm:grid-cols-4">
            {SITE_CONFIG.stats.map((stat, idx) => (
              <div
                key={stat.id}
                className="rounded-2xl border border-[#fcf6ea]/15 bg-[#0a0e19]/65 px-4 py-3 backdrop-blur-md"
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#fcf6ea]/65">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-display text-2xl font-bold tracking-tight text-[#fcf6ea] sm:text-3xl">
                  <span
                    ref={(el) => {
                      statRefs.current[idx] = el;
                    }}
                    className="tabular-nums-strict text-highlight"
                  >
                    {stat.prefix}
                    {stat.value.toLocaleString("en-IN")}
                    {stat.suffix}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
