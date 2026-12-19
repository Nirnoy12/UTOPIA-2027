"use client";

import { ArrowUpRight, Globe, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { TransitionLink } from "@/components/ui";
import { SITE_CONFIG } from "@/data/site";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils";

const EXPLORE_LINKS = [
  { label: "ABOUT US", href: "/about" },
  { label: "SPONSORS", href: "/sponsors" },
  { label: "SCHEDULE", href: "/schedule" },
  { label: "CONTACT US", href: "/contact" },
] as const;

const DISCOVER_LINKS = [
  { label: "HOME", href: "/" },
  { label: "EVENTS", href: "/events" },
  { label: "OUR TEAM", href: "/team" },
  { label: "GALLERY", href: "/gallery" },
] as const;

function SocialIcon({ label }: { label: string }) {
  if (label === "Instagram") return <Instagram className="h-4 w-4" aria-hidden="true" />;
  if (label === "WhatsApp") return <MessageCircle className="h-4 w-4" aria-hidden="true" />;
  return <Mail className="h-4 w-4" aria-hidden="true" />;
}

export function Footer() {
  return (
    <footer
      className="relative z-10 overflow-hidden border-t border-[#F5F4F0]/15 bg-[var(--festival-cocoa)] pb-10 pt-12 text-[#F5F4F0] sm:pt-14 lg:pb-12 lg:pt-16"
    >
      {/* Subtle warm dark texture matching editorial footer look */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(217,56,30,0.12),_transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="paper-grain-overlay pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-screen"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        {/* 4-Column Layout: Brand & Info | Explore | Discover | Connect */}
        <div className="grid gap-10 text-center lg:grid-cols-12 lg:text-left">
          {/* Column 1: Brand Title, About Copy & Campus Info */}
          <div className="flex flex-col items-center space-y-4 lg:col-span-4 lg:items-start">
            <TransitionLink
              href="/"
              className="inline-block font-display text-3xl font-extrabold tracking-tight text-highlight transition-opacity hover:opacity-90 sm:text-4xl"
            >
              {SITE_CONFIG.name}
            </TransitionLink>

            <p className="max-w-sm text-sm leading-relaxed text-[#F5F4F0]/80">
              {SITE_CONFIG.footerDescription}
            </p>

            <div className="w-full space-y-1.5 border-t border-[#F5F4F0]/12 pt-3 text-xs text-[#F5F4F0]/75">
              <p className="font-semibold text-[#F5F4F0]">
                {SITE_CONFIG.dateLabel} · {SITE_CONFIG.hostInstitute}
              </p>
              <p>{SITE_CONFIG.venueAddress}</p>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-1 lg:justify-start">
                <a
                  href={SITE_CONFIG.mapsUrl}
                  {...EXTERNAL_LINK_PROPS}
                  className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-highlight transition-colors hover:text-[#F5F4F0]"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Google Maps
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.collegeWebsiteUrl}
                  {...EXTERNAL_LINK_PROPS}
                  className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-highlight transition-colors hover:text-[#F5F4F0]"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  mckvie.edu.in
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2 & 3: EXPLORE + DISCOVER */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div className="space-y-4">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-highlight">
                EXPLORE
              </h2>
              <ul className="space-y-3 text-xs font-semibold tracking-[0.08em] text-[#F5F4F0]/90 sm:text-sm">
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

            <div className="space-y-4">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-highlight">
                DISCOVER
              </h2>
              <ul className="space-y-3 text-xs font-semibold tracking-[0.08em] text-[#F5F4F0]/90 sm:text-sm">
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

          {/* Column 4: CONNECT */}
          <div className="flex flex-col items-center space-y-4 lg:col-span-4 lg:items-start">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-highlight">
              CONNECT
            </h2>
            <ul className="space-y-3.5 text-sm text-[#F5F4F0]/85">
              {SITE_CONFIG.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...EXTERNAL_LINK_PROPS}
                    className="group inline-flex items-center gap-3.5 transition-colors hover:text-highlight"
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

        {/* Bottom Centered Copyright Strip */}
        <div className="mt-10 border-t border-[#F5F4F0]/15 pt-6 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#F5F4F0]/60">
            © 2027 {SITE_CONFIG.name} · {SITE_CONFIG.hostInstitute}. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
