import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Ticket,
  Trophy,
  Users,
} from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { TBA } from "@/components/ui/TBA";
import { EVENTS_DATA } from "@/data/events";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return EVENTS_DATA.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = EVENTS_DATA.find((e) => e.slug === slug);
  if (!event) return { title: "Event Not Found" };

  return {
    title: `${event.title} (${event.subtitle})`,
    description: event.tagline,
    alternates: { canonical: `/events/${event.slug}` },
    openGraph: {
      title: `${event.title} — ${event.subtitle} | ${SITE_CONFIG.name}`,
      description: event.tagline,
      url: `${ENV.siteUrl}/events/${event.slug}`,
    },
  };
}

export default async function EventDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const event = EVENTS_DATA.find((e) => e.slug === slug);
  if (!event) notFound();

  return (
    <div className="bg-bg text-ink">
      <RouteIntro
        variant="diagonal-slash"
        chapterCode="03b"
        label="Stage Rulebook"
      />

      <section className="mx-auto max-w-[1360px] px-4 pb-20 pt-28 sm:px-6 sm:pt-36 lg:px-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4">
          <Button href="/events" variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to All Events
          </Button>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-accent">
            <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
            Playbill {event.serial} · {event.category}
          </span>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-ink/15 bg-[#070910] shadow-elev-3">
              <Image
                src={event.image}
                alt={`${event.title} — ${event.subtitle}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070910] via-[#070910]/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-[#fcf6ea]">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="highlight">
                    {event.category} · {event.subtitle}
                  </Badge>
                  {event.isTBA && <Badge variant="tba">Lineup TBA</Badge>}
                </div>
                <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
                  {event.title}
                </h1>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-ink">About This Stage</h2>
              <p className="max-w-[65ch] text-base leading-relaxed text-ink-muted">
                {event.description}
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-ink">Rules &amp; Guidelines</h2>
              <ul className="space-y-3 rounded-3xl border border-ink/15 bg-surface-elevated p-6">
                {event.rules.map((rule) => (
                  <li key={rule} className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {event.isTBA && (
              <TBA
                badgeText="Pro-Show Announcement Pending"
                title="Headline Artist & Final Set Times Announcing Soon"
                description="Follow official updates or become a Title / Platinum partner to co-present this closing night performance."
                showSponsorCta
              />
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-6 rounded-3xl border border-ink/20 bg-[#070910] p-7 text-[#fcf6ea] shadow-elev-4">
              <div className="space-y-1 border-b border-[#fcf6ea]/15 pb-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-highlight">
                  Stage Dossier · {event.serial}
                </p>
                <p className="text-sm font-medium text-[#fcf6ea]/85">{event.subtitle}</p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[#fcf6ea]/70">
                    <Trophy className="h-4 w-4 text-highlight" aria-hidden="true" />
                    Prize Pool
                  </span>
                  <span className="font-bold text-highlight">{event.prizePool}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[#fcf6ea]/70">
                    <Users className="h-4 w-4 text-highlight" aria-hidden="true" />
                    Team Size
                  </span>
                  <span className="font-medium text-[#fcf6ea]">{event.teamSize}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[#fcf6ea]/70">
                    <Calendar className="h-4 w-4 text-highlight" aria-hidden="true" />
                    Date &amp; Time
                  </span>
                  <span className="font-medium text-[#fcf6ea]">
                    {event.dateLabel} · {event.timeLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[#fcf6ea]/70">
                    <MapPin className="h-4 w-4 text-highlight" aria-hidden="true" />
                    Venue
                  </span>
                  <span className="font-medium text-[#fcf6ea]">{event.venue}</span>
                </div>
              </div>

              <div className="space-y-3 border-t border-[#fcf6ea]/15 pt-5">
                <Button
                  href={event.registrationUrl}
                  external
                  variant="primary"
                  size="lg"
                  className="w-full !rounded-full !border-0 !bg-accent !text-[#fcf6ea] hover:!bg-highlight hover:!text-[#07090f]"
                >
                  Register Team (Placeholder)
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  href="/schedule"
                  variant="outline"
                  size="md"
                  className="w-full !rounded-full !border-[#fcf6ea]/25 !bg-[#fcf6ea]/5 !text-[#fcf6ea] hover:!border-highlight hover:!text-highlight"
                >
                  View Full Schedule
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SponsorBanner />
    </div>
  );
}
