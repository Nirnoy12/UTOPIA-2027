"use client";

import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useSkin } from "@/components/skins/SkinProvider";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils";

export function Footer() {
  const { skin } = useSkin();
  const Divider = skin.motifs.Divider;

  return (
    <footer className="bg-ink text-ink-inverted pb-24 pt-0 lg:pb-16">
      <Divider className="text-highlight/70" />

      <div className="mx-auto max-w-container px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <Logo
              variant="lockup"
              surface="ink"
              subtitle={SITE_CONFIG.themeStatus}
              showPlaceholderTag
            />
            <p className="max-w-sm text-sm leading-relaxed text-ink-inverted/80">
              {skin.tagline || SITE_CONFIG.tagline}
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-medium text-ink-inverted/85">
              <span className="rounded-pill border border-ink-inverted/25 px-3 py-1">
                Date: {SITE_CONFIG.dateLabel} (Tentative)
              </span>
              <span className="rounded-pill border border-ink-inverted/25 px-3 py-1">
                Venue: {SITE_CONFIG.venueShort}
              </span>
            </div>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-highlight">
              Festival
            </h2>
            <ul className="space-y-2 text-sm text-ink-inverted/85">
              {SITE_CONFIG.navItems.slice(0, 5).map((item) => (
                <li key={item.href}>
                  <TransitionLink href={item.href} className="transition-colors hover:text-highlight">
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-highlight">
              Connect
            </h2>
            <ul className="space-y-2 text-sm text-ink-inverted/85">
              {SITE_CONFIG.navItems.slice(5).map((item) => (
                <li key={item.href}>
                  <TransitionLink href={item.href} className="transition-colors hover:text-highlight">
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
              {SITE_CONFIG.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...EXTERNAL_LINK_PROPS}
                    className="inline-flex items-center gap-1 transition-colors hover:text-highlight"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-highlight">
              Partner With Us
            </h2>
            <p className="text-sm leading-relaxed text-ink-inverted/85">
              Support student music, dance, and cultural stages while putting your brand across campus.
            </p>
            <a
              href={SPONSOR_FORM_URL}
              {...EXTERNAL_LINK_PROPS}
              className="inline-flex items-center gap-2 rounded-pill border border-ink-inverted bg-highlight px-5 py-2.5 text-sm font-semibold text-highlight-ink transition-transform hover:-translate-y-0.5 active:translate-y-[1px]"
            >
              Become a Sponsor
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-ink-inverted/20 pt-6 text-xs text-ink-inverted/85 sm:flex-row sm:items-center">
          <p>© 2027 {SITE_CONFIG.name}. Placeholder build prior to theme reveal.</p>
          <p>{SITE_CONFIG.contactEmail}</p>
        </div>
      </div>
    </footer>
  );
}
