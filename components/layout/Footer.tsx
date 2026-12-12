"use client";

import { ArrowUpRight, Globe, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { SITE_CONFIG, SPONSORS_PATH } from "@/data/site";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils";

const EXPLORE_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Schedule", href: "/schedule" },
  { label: "Contact Us", href: "/contact" },
] as const;

const DISCOVER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Events", href: "/events" },
  { label: "Our Team", href: "/team" },
  { label: "Gallery", href: "/gallery" },
] as const;

function SocialIcon({ label }: { label: string }) {
  if (label === "Instagram") return <Instagram className="h-4 w-4" aria-hidden="true" />;
  if (label === "WhatsApp") return <MessageCircle className="h-4 w-4" aria-hidden="true" />;
  return <Mail className="h-4 w-4" aria-hidden="true" />;
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#F5F4F0]/15 bg-[#0B0B0C] pb-24 pt-16 text-[#F5F4F0] lg:pb-14 lg:pt-20">
      {/* Subtle dark cotton-paper grain overlay matching global craft texture */}
      <div
        aria-hidden="true"
        className="paper-grain-overlay pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-screen"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        {/* Top Wordmark + Partnership Callout */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#F5F4F0]/15 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <TransitionLink
              href="/"
              className="inline-block font-display text-5xl font-extrabold leading-none tracking-[-0.05em] text-[#F5F4F0] transition-colors hover:text-highlight sm:text-7xl"
            >
              {SITE_CONFIG.name}
            </TransitionLink>
            <p className="mt-4 text-sm leading-relaxed text-[#F5F4F0]/75 sm:text-base">
              {SITE_CONFIG.footerDescription}
            </p>
          </div>

          <div className="flex items-center justify-between gap-6 lg:justify-end">
            <p className="max-w-xs font-display text-2xl font-bold leading-tight tracking-tight text-[#F5F4F0] sm:text-3xl">
              An idea, a partnership?{" "}
              <span className="text-[#F5F4F0]/70">Let&apos;s talk about it!</span>
            </p>
            <TransitionLink
              href={SPONSORS_PATH}
              aria-label="Become a Sponsor"
              data-cursor="magnetic"
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F5F4F0] text-[#0B0B0C] transition-transform duration-300 hover:scale-105 hover:bg-highlight"
            >
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </TransitionLink>
          </div>
        </div>

        {/* Main Footer Grid: Brand Info + Side-by-Side Explore/Discover + Connect */}
        <div className="grid gap-10 py-12 lg:grid-cols-12">
          {/* Campus & Edition Meta */}
          <div className="space-y-2.5 text-sm text-[#F5F4F0]/75 lg:col-span-4">
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-highlight">
              Edition &amp; Campus
            </h2>
            <p className="pt-1 font-medium text-[#F5F4F0]">{SITE_CONFIG.hostInstitute}</p>
            <p>{SITE_CONFIG.dateLabel}</p>
            <p>{SITE_CONFIG.venueAddress}</p>
            <a
              href={SITE_CONFIG.mapsUrl}
              {...EXTERNAL_LINK_PROPS}
              className="inline-flex items-center gap-1.5 pt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-highlight transition-colors hover:text-[#F5F4F0]"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Open Campus on Google Maps
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <div>
              <a
                href={SITE_CONFIG.collegeWebsiteUrl}
                {...EXTERNAL_LINK_PROPS}
                className="inline-flex items-center gap-1.5 pt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-highlight transition-colors hover:text-[#F5F4F0]"
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                College Website (mckvie.edu.in)
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Explore + Discover (side-by-side on mobile and tablet/desktop) */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div className="space-y-3">
              <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-highlight">
                Explore
              </h2>
              <ul className="space-y-2.5 text-sm font-medium text-[#F5F4F0]/85">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.href}>
                    <TransitionLink
                      href={item.href}
                      className="transition-colors hover:text-highlight"
                    >
                      {item.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-highlight">
                Discover
              </h2>
              <ul className="space-y-2.5 text-sm font-medium text-[#F5F4F0]/85">
                {DISCOVER_LINKS.map((item) => (
                  <li key={item.href}>
                    <TransitionLink
                      href={item.href}
                      className="transition-colors hover:text-highlight"
                    >
                      {item.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Connect */}
          <div className="space-y-3 lg:col-span-4">
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-highlight">
              Connect
            </h2>
            <ul className="space-y-3 text-sm text-[#F5F4F0]/85">
              {SITE_CONFIG.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...EXTERNAL_LINK_PROPS}
                    className="group inline-flex items-center gap-3 transition-colors hover:text-highlight"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F5F4F0]/20 bg-[#F5F4F0]/5 text-[#F5F4F0] transition-colors group-hover:border-highlight group-hover:text-highlight">
                      <SocialIcon label={social.label} />
                    </span>
                    <span className="break-all">{social.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#F5F4F0]/15 pt-6 text-xs text-[#F5F4F0]/60 sm:flex-row sm:items-center">
          <p>© 2027 Utopia. All rights reserved.</p>
          <p>{SITE_CONFIG.hostInstitute}</p>
        </div>
      </div>
    </footer>
  );
}
