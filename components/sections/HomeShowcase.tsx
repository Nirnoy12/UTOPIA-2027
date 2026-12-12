"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, Calendar, CalendarClock, Sparkles } from "lucide-react";
import { HomeSponsorMarquee } from "@/components/sections/HomeSponsorMarquee";
import { LineupReveal } from "@/components/sections/LineupReveal";
import { useSkin } from "@/components/skins/SkinProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { EVENTS_DATA } from "@/data/events";
import { SCHEDULE_SLOTS } from "@/data/schedule";
import { SITE_CONFIG, SPONSORS_PATH } from "@/data/site";
import { useDeviceCapabilities } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function HomeShowcase() {
  const { skin } = useSkin();
  const aboutSectionRef = useRef<HTMLElement>(null);
  const eventsSectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  const onStage = EVENTS_DATA.filter((e) => e.id.startsWith("ev-on-"));
  const offStage = EVENTS_DATA.filter((e) => e.id.startsWith("ev-off-"));
  const schedulePreview = SCHEDULE_SLOTS.slice(0, 3);

  useEffect(() => {
    if (prefersReducedMotion || !aboutSectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-highlight-item", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: aboutSectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".about-keyword-underline", {
        scaleX: 0,
        duration: 0.85,
        delay: 0.25,
        ease: "power3.out",
        transformOrigin: "left center",
        clearProps: "transform",
        scrollTrigger: {
          trigger: aboutSectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, aboutSectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || !eventsSectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".onstage-card", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".onstage-grid",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".offstage-row", {
        x: -24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".offstage-list",
          start: "top 84%",
          once: true,
        },
      });
    }, eventsSectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div className="relative z-10 overflow-x-clip">
      {/* Highlighted Festival Introduction */}
      <section
        id="ch-02"
        ref={aboutSectionRef}
        className="relative overflow-hidden border-t border-highlight/25 bg-[#070910] py-20 text-[#fcf6ea] sm:py-28"
      >
        {/* Subtle Ambient Glow Backdrop */}
        <div
          aria-hidden="true"
          className="cataract-drift pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-accent/15 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="cataract-drift pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-highlight/15 blur-[110px]"
          style={{ animationDelay: "-4s" }}
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="rounded-3xl border border-highlight/30 bg-gradient-to-br from-[#0d111d]/95 via-[#090c16]/95 to-[#120b0d]/95 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-10 lg:p-12">
            <div className="about-highlight-item flex flex-wrap items-center justify-between gap-3 border-b border-[#fcf6ea]/15 pb-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-highlight/50 bg-highlight/15 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-highlight">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE_CONFIG.about.eyebrow}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#fcf6ea]/20 bg-[#fcf6ea]/5 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#fcf6ea]/90">
                <Calendar className="h-3.5 w-3.5 text-highlight" aria-hidden="true" />
                {SITE_CONFIG.dateLabel}
              </span>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="about-highlight-item lg:col-span-7">
                <h2 className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#fcf6ea] sm:text-5xl">
                  <span className="text-highlight">UTOPIA 2K27</span> is the{" "}
                  <span className="relative inline-block text-highlight">
                    annual cultural program
                    <span
                      aria-hidden="true"
                      className="about-keyword-underline absolute inset-x-0 -bottom-1 h-[3px] rounded-full bg-gradient-to-r from-accent via-highlight to-highlight"
                    />
                  </span>{" "}
                  of MCKV Institute of Engineering.
                </h2>
              </div>

              <div className="about-highlight-item space-y-5 lg:col-span-5">
                <p className="text-base leading-relaxed text-[#fcf6ea]/85 sm:text-lg">
                  {SITE_CONFIG.about.body}
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Music", "Dance", "Art", "Fashion", "Creativity", "Student Talent"].map(
                    (pillar) => (
                      <span
                        key={pillar}
                        className="rounded-full border border-highlight/30 bg-highlight/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-highlight transition-all duration-300 hover:-translate-y-0.5 hover:border-highlight hover:bg-highlight hover:text-[#07090f]"
                      >
                        {pillar}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="about-highlight-item mt-8 grid gap-3 border-t border-[#fcf6ea]/15 pt-6 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#fcf6ea]/12 bg-[#070910]/70 px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-highlight">
                  Organised By
                </p>
                <p className="mt-1 font-display text-base font-bold text-[#fcf6ea]">
                  MCKV Institute of Engineering
                </p>
                <p className="text-xs text-[#fcf6ea]/70">Liluah, Howrah, West Bengal</p>
              </div>
              <div className="rounded-2xl border border-[#fcf6ea]/12 bg-[#070910]/70 px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-highlight">
                  Program Dates
                </p>
                <p className="mt-1 font-display text-base font-bold text-[#fcf6ea]">
                  29 – 30 January 2027
                </p>
                <p className="text-xs text-[#fcf6ea]/70">Two days of stage &amp; campus energy</p>
              </div>
              <div className="rounded-2xl border border-[#fcf6ea]/12 bg-[#070910]/70 px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-highlight">
                  Program Lineup
                </p>
                <p className="mt-1 font-display text-base font-bold text-[#fcf6ea]">
                  7 Competitions · 3 Live Acts
                </p>
                <p className="text-xs text-[#fcf6ea]/70">4 On-Stage · 3 Off-Stage · Band, Artist &amp; DJ</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Day 01 Band & Day 02 Singer + DJ Reveal */}
      <LineupReveal />

      {/* On-Stage & Off-Stage Events + Schedule Teaser + 3D Gallery */}
      <section
        id="ch-04"
        ref={eventsSectionRef}
        className="relative border-t border-ink/15 bg-bg py-20 text-ink sm:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-highlight/25 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink">
                <Calendar className="h-3 w-3 text-accent" aria-hidden="true" />
                {SITE_CONFIG.dateLabel} · 4 Competitions
              </span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-6xl">
                On-stage events
              </h2>
            </div>
            <Button href="/events" variant="outline" size="md">
              Explore All Events
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="onstage-grid mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {onStage.map((event) => (
              <TransitionLink
                key={event.id}
                href={`/events/${event.slug}`}
                data-cursor="view"
                className="onstage-card group relative block aspect-[3/4] overflow-hidden rounded-3xl border border-ink/15 bg-[#070910] text-[#fcf6ea] shadow-elev-2 transition-all duration-500 hover:-translate-y-1.5 hover:border-highlight hover:shadow-elev-4"
              >
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-accent/25 via-transparent to-highlight/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070910] via-[#070910]/25 to-transparent"
                />
                <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                  <span className="rounded-full bg-[#fcf6ea]/90 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#07090f]">
                    {event.serial}
                  </span>
                  <span className="rounded-full border border-[#fcf6ea]/25 bg-[#070910]/65 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-highlight backdrop-blur-md">
                    On-Stage
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-2xl font-bold">{event.title}</h3>
                  <p className="mt-1 text-sm text-highlight">{event.subtitle}</p>
                  <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#fcf6ea]/80 transition-colors group-hover:text-highlight">
                    View Details
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </TransitionLink>
            ))}
          </div>

          <div className="mt-20 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/12 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
                3 Creative Competitions
              </span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-6xl">
                Off-stage events
              </h2>
            </div>
          </div>

          <div className="offstage-list mt-8 border-t border-ink/15">
            {offStage.map((event) => (
              <TransitionLink
                key={event.id}
                href={`/events/${event.slug}`}
                data-cursor="view"
                className="offstage-row group flex items-center gap-4 border-b border-ink/15 py-5 transition-colors hover:bg-surface/60 sm:gap-8 sm:px-3"
              >
                <span className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-ink/10 sm:h-28 sm:w-44">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="176px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                    {event.serial} · {event.subtitle}
                  </span>
                  <span className="mt-0.5 block font-display text-xl font-bold transition-colors group-hover:text-accent sm:text-3xl">
                    {event.title}
                  </span>
                  <span className="mt-1 hidden text-xs text-ink-muted sm:block">
                    {event.tagline}
                  </span>
                </span>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/20 transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-[#fcf6ea]">
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </TransitionLink>
            ))}
          </div>
          <div className="mt-8">
            <Button href="/events" variant="primary" size="md">
              View All Events
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          {/* Schedule Horizon Teaser + 3D Gallery Portal Card */}
          <div className="mt-20 grid gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-ink/15 bg-surface p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between gap-4 border-b border-ink/15 pb-4">
                <div>
                  <span className="inline-flex items-center rounded-full bg-highlight/25 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink">
                    {SITE_CONFIG.dateLabel}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                    Program Schedule &amp; Lineup
                  </h3>
                </div>
                <Button href="/schedule" variant="outline" size="sm">
                  <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                  Full Schedule
                </Button>
              </div>
              <div className="mt-4 divide-y divide-ink/10">
                {schedulePreview.length > 0 ? (
                  schedulePreview.map((slot) => (
                    <div
                      key={slot.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-sm"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-accent tabular-nums-strict">
                          {slot.time}
                        </span>
                        <span className="font-semibold text-ink">{slot.title}</span>
                      </div>
                      <Badge variant="neutral">{slot.venue}</Badge>
                    </div>
                  ))
                ) : (
                  <div className="space-y-4 py-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-ink/15 bg-surface-elevated p-4">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                          Day 01 · 29 January 2027
                        </p>
                        <p className="mt-1 font-display text-lg font-bold text-ink">
                          Live Band Performance
                        </p>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          Band reveal soon · MCKVIE Campus
                        </p>
                      </div>
                      <div className="rounded-2xl border border-ink/15 bg-surface-elevated p-4">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                          Day 02 · 30 January 2027
                        </p>
                        <p className="mt-1 font-display text-lg font-bold text-ink">
                          Guest Artist &amp; DJ Night
                        </p>
                        <p className="mt-0.5 text-xs text-ink-muted">
                          Artist &amp; DJ reveal soon · MCKVIE Campus
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-ink-muted">
                      Detailed event-wise timings for 29 &amp; 30 January 2027 will be announced soon.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <TransitionLink
              href="/gallery"
              data-cursor="view"
              className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl border border-ink/20 bg-[#070910] p-6 text-[#fcf6ea] shadow-elev-3 sm:p-8 lg:col-span-5"
            >
              <Image
                src="/images/art/gallery-crowd.jpg"
                alt="Curved 3D Exhibition Room Portal"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070910] via-[#070910]/45 to-transparent"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-highlight/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-highlight backdrop-blur-md">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Interactive 3D Room
                </span>
              </div>
              <div className="relative z-10 space-y-2 pt-12">
                <h3 className="font-display text-3xl font-bold tracking-tight">
                  Walk the 3D Gallery Cylinder
                </h3>
                <p className="text-sm text-[#fcf6ea]/80">
                  Drag across past edition highlights reflected on virtual courtyard water and zoom straight into archive prints.
                </p>
              </div>
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* Waterfront Patronage Gate */}
      <section
        id="ch-06"
        className="relative overflow-hidden border-t border-[#fcf6ea]/15 bg-[#070910] py-24 text-[#fcf6ea] sm:py-32"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/images/art/sponsor-stage.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070910] via-[#070910]/55 to-[#070910]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="mt-4 text-center">
            <h2
              className="font-display font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[#fcf6ea] md:whitespace-nowrap"
              style={{ fontSize: "clamp(2rem, 5.1vw, 4.8rem)" }}
            >
              YOUR BRAND, CENTER STAGE.
            </h2>
            <p
              aria-hidden="true"
              className="water-reflection-text mx-auto hidden font-display font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-highlight/80 md:block md:whitespace-nowrap"
              style={{ fontSize: "clamp(2rem, 5.1vw, 4.8rem)" }}
            >
              YOUR BRAND, CENTER STAGE.
            </p>
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-[#fcf6ea]/80 sm:text-base">
            {skin.copy.sectionIntros.sponsors} Celebrating music, dance, art, fashion, creativity, and student talent at MCKV Institute of Engineering, Liluah, Howrah.
          </p>

          {/* Highlighted Left-to-Right Sponsor Logo Marquee */}
          <HomeSponsorMarquee />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_CONFIG.stats.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl border border-[#fcf6ea]/18 bg-[#0d111d]/80 p-6 backdrop-blur-md sm:p-7"
              >
                <span className="font-display text-3xl font-extrabold tracking-tight text-highlight sm:text-4xl">
                  {stat.displayValue}
                </span>
                <p className="mt-2 text-base font-semibold text-[#fcf6ea]">{stat.label}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#fcf6ea]/70">{stat.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Button
              href={SPONSORS_PATH}
              variant="primary"
              size="lg"
              magnetic
              cursorMode="magnetic"
              className="!rounded-full !border-0 !bg-accent !px-8 !text-[#fcf6ea] shadow-[0_14px_38px_rgba(217,56,30,0.48)] hover:!bg-highlight hover:!text-[#07090f]"
            >
              Become a Sponsor
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href="/sponsors#event-sponsorship"
              variant="outline"
              size="lg"
              className="!rounded-full !border-[#fcf6ea]/25 !bg-[#fcf6ea]/5 !text-[#fcf6ea] backdrop-blur-md hover:!border-highlight hover:!text-highlight"
            >
              Explore Event Sponsorship
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
