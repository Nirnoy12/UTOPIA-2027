"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Calendar, Trophy, Users } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ImageWithText } from "@/components/ui/ImageWithText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TBA } from "@/components/ui/TBA";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { EVENTS_DATA } from "@/data/events";
import { GALLERY_DATA } from "@/data/gallery";
import { SITE_CONFIG } from "@/data/site";
import { PAST_SPONSORS } from "@/data/sponsors";
import { MOTION_TOKENS } from "@/lib/motion";
import { useDeviceTier } from "@/lib/useDeviceTier";

gsap.registerPlugin(ScrollTrigger);

export function HomeShowcase() {
  const statsRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useDeviceTier();

  const featuredEvents = EVENTS_DATA.filter((e) => e.featured).slice(0, 3);
  const galleryPreview = GALLERY_DATA.slice(0, 4);

  useEffect(() => {
    const container = statsRef.current;
    if (!container || prefersReducedMotion) return;

    const nums = container.querySelectorAll<HTMLElement>("[data-count-target]");
    const triggers: ScrollTrigger[] = [];

    nums.forEach((el) => {
      const target = Number(el.dataset.countTarget || 0);
      const obj = { val: 0 };
      const tween = gsap.to(obj, {
        val: target,
        duration: 1.15,
        ease: MOTION_TOKENS.easings.gsapEnter,
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
        onUpdate: () => {
          el.textContent = Math.round(obj.val).toLocaleString("en-IN");
        },
      });
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [prefersReducedMotion]);

  return (
    <>
      {/* 1. About & Scale Highlights */}
      <section className="mx-auto max-w-container px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <ScrollReveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow={SITE_CONFIG.about.eyebrow}
                title={SITE_CONFIG.about.heading}
                description={SITE_CONFIG.about.body}
              />
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Button href="/sponsors" variant="outline" size="md" cursorMode="view">
                Explore Sponsorships
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </ScrollReveal>

        <div ref={statsRef} className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.stats.map((stat) => (
            <Card key={stat.id} elevation={2} interactive>
              <p className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {stat.prefix}
                <span data-count-target={stat.value} className="tabular-nums-strict">
                  {stat.value.toLocaleString("en-IN")}
                </span>
                <span className="text-accent">{stat.suffix}</span>
              </p>
              <p className="mt-2 font-medium text-ink">{stat.label}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{stat.detail}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* 2. Featured Events Teaser (Mobile scroll-snap rail, Desktop 3-col grid) */}
      <section className="border-y border-border bg-surface/45 py-20 sm:py-28">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Flagship Competitions"
                title="Built for packed amphitheatres and headline energy."
                description="Preview three anchor stages out of 30+ planned cultural, music, dance, fashion, and gaming competitions."
              />
              <Button href="/events" variant="secondary" size="md" className="shrink-0">
                View All Events
                <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
              </Button>
            </div>
          </ScrollReveal>

          <div className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
            {featuredEvents.map((ev) => (
              <TransitionLink
                key={ev.id}
                href={`/events/${ev.slug}`}
                data-cursor="view"
                className="group block w-[84vw] shrink-0 snap-center md:w-auto"
              >
                <ImageWithText
                  src={ev.image}
                  alt={ev.title}
                  width={1200}
                  height={750}
                  variant="floorFade"
                  aspectClassName="aspect-[4/5] sm:aspect-[4/3]"
                  sizes="(max-width: 768px) 84vw, 33vw"
                >
                  <div className="space-y-3">
                    <Badge variant="accent">{ev.category}</Badge>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                      {ev.title}
                    </h3>
                    <p className="line-clamp-2 text-sm text-ink-muted">{ev.tagline}</p>
                    <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-[11px] text-ink-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Trophy className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        {ev.prizePool}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        {ev.teamSize}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        {ev.timeLabel}
                      </span>
                    </div>
                  </div>
                </ImageWithText>
              </TransitionLink>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Past-Edition Gallery Teaser */}
      <section className="mx-auto max-w-container px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Past Editions Archive"
              title="Atmosphere from earlier stages."
              description="Placeholder visual compositions previewing our masonry gallery system prior to official photography upload."
            />
            <Button href="/gallery" variant="outline" size="md" className="shrink-0">
              Open Full Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {galleryPreview.map((item, idx) => (
            <TransitionLink
              key={item.id}
              href="/gallery"
              data-cursor="view"
              className="block"
            >
              <ImageWithText
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                variant={idx % 2 === 0 ? "scrim" : "blur"}
                aspectClassName="aspect-[4/5]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              >
                <div className="space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                    {item.year} • {item.category}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                </div>
              </ImageWithText>
            </TransitionLink>
          ))}
        </div>
      </section>

      {/* 4. Sponsor Logo Strip + TBA Note */}
      <section className="border-t border-border bg-surface/50 py-20 sm:py-24">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Partner Ecosystem (Placeholder)"
                title="Brands that power campus culture."
                description="Commercial sponsor slots for UTOPIA 2027 are open now. Placeholder partner marks shown below."
              />
              <Button href="/sponsors" variant="ghost" size="sm">
                See All Sponsor Benefits
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {PAST_SPONSORS.map((sp) => (
              <div
                key={sp.id}
                className="flex flex-col items-center justify-center gap-2 rounded-lg border border-border bg-surface p-5 shadow-elev-1 transition-colors hover:border-border-strong"
              >
                <Image
                  src={sp.logoSrc}
                  alt={`${sp.name} placeholder logo`}
                  width={280}
                  height={80}
                  className="h-9 w-auto object-contain"
                />
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                  {sp.tierLabel}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <TBA
              badgeText="Theme & Venue Pending"
              title="2027 Theme Reveal & Official Campus Layout Coming Soon"
              description="Every structural layout and sponsorship deliverable is live now. Once the 2027 theme is selected, colors, display type, and event artwork swap via a single preset."
              showSponsorCta
            />
          </div>
        </div>
      </section>

      {/* 5. Sponsor CTA Band */}
      <SponsorBanner />
    </>
  );
}
