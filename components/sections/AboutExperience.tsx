"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowRight, Compass, Flame, Music2, Sparkles, Users } from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { Button } from "@/components/ui/Button";
import { TBA } from "@/components/ui/TBA";
import { SITE_CONFIG } from "@/data/site";
import { splitReveal, useDeviceCapabilities } from "@/lib/motion";

const CHRONICLE_CHAPTERS = [
  {
    code: "I",
    title: "Movement & Silk",
    href: "/events",
    cta: "Explore Competitions",
    icon: Flame,
    image: "/images/art/dance-nritya.jpg",
    description:
      "Classical precision meeting raw street choreography on floodlit amphitheatre risers in front of four thousand cheering students.",
  },
  {
    code: "II",
    title: "Electric Acoustics",
    href: "/events",
    cta: "See Live Stages",
    icon: Music2,
    image: "/images/art/music-alaap.jpg",
    description:
      "Afternoon courtyard baithaks around brass lanterns shifting into full guitar stacks, live percussion, and concert lasers after dusk.",
  },
  {
    code: "III",
    title: "Handloom & Theatre",
    href: "/gallery",
    cta: "Walk 3D Gallery",
    icon: Sparkles,
    image: "/images/art/gallery-craft.jpg",
    description:
      "Tactile campus craft ateliers, chalk-ring street theatre collectives, sculptural fashion walks, and printmaker broadsheets.",
  },
  {
    code: "IV",
    title: "Campus Coalition",
    href: "/sponsors",
    cta: "Explore Sponsorships",
    icon: Users,
    image: "/images/art/baithak-dusk.jpg",
    description:
      "Forty-five+ visiting college contingents turning concrete lawns into an annual winter crossroads for artists, brands, and alumni.",
  },
] as const;

export function AboutExperience() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    if (prefersReducedMotion || !headlineRef.current) return;
    const split = splitReveal(headlineRef.current, { duration: 0.85, stagger: 0.05 });
    return () => {
      split?.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <div className="overflow-x-clip">
      <RouteIntro
        variant="focus-pull"
        chapterCode="01b"
        label="Living Chronicle"
      />

      {/* 1. Monet Prologue Focus-Pull Atmospheric Hero */}
      <section className="relative overflow-hidden bg-[#070910] pb-20 pt-28 text-[#fcf6ea] sm:pb-28 sm:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/images/art/hero-courtyard.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-38"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070910]/80 via-[#070910]/65 to-[#070910]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-highlight">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>The Living Chronicle · {SITE_CONFIG.dateLabel} (Tentative)</span>
          </div>

          <h1
            ref={headlineRef}
            className="mt-5 max-w-5xl font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#fcf6ea]"
            style={{ fontSize: "clamp(2.8rem, 6.6vw, 6rem)" }}
          >
            {SITE_CONFIG.about.heading}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#fcf6ea]/80 sm:text-lg">
            {SITE_CONFIG.about.body}
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {SITE_CONFIG.stats.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl border border-[#fcf6ea]/15 bg-[#0d111d]/70 p-5 backdrop-blur-md"
              >
                <p className="font-display text-3xl font-bold text-highlight tabular-nums-strict">
                  {stat.prefix}
                  {stat.value.toLocaleString("en-IN")}
                  {stat.suffix}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#fcf6ea]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Alternating Daylight Chapter Plates */}
      <section className="bg-bg py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-[1360px] space-y-16 px-4 sm:px-6 lg:px-10">
          {CHRONICLE_CHAPTERS.map((chap, idx) => {
            const Icon = chap.icon;
            const reverse = idx % 2 === 1;
            return (
              <ScrollReveal key={chap.code}>
                <div className="grid items-center gap-8 rounded-[2rem] border border-ink/15 bg-surface-elevated p-6 shadow-elev-2 sm:p-10 lg:grid-cols-12">
                  <div
                    className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#070910] lg:col-span-6 ${
                      reverse ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={chap.image}
                      alt={chap.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>

                  <div className={`space-y-4 lg:col-span-6 ${reverse ? "lg:order-1 lg:pr-6" : "lg:pl-6"}`}>
                    <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>Chapter {chap.code}</span>
                    </div>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
                      {chap.title}
                    </h2>
                    <p className="text-base leading-relaxed text-ink-muted">
                      {chap.description}
                    </p>
                    <div className="pt-2">
                      <Button href={chap.href} variant="primary" size="md" cursorMode="view">
                        {chap.cta}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}

          <TBA
            badgeText="Theme & Venue Pending"
            title="2027 Theme Reveal & Official Campus Map Announcing Soon"
            description="While our core committee locks in the official 2027 theme identity and confirmed campus ground plan, sponsors and college contingents can already review tiers and contact leads."
            showSponsorCta
          />
        </div>
      </section>

      <SponsorBanner />
    </div>
  );
}
