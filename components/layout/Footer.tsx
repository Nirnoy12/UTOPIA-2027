"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { BRAND_ASSETS } from "@/data/brand";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#0B0B0C] pb-24 pt-16 text-[#F5F4F0] lg:pb-14 lg:pt-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        {/* Top PDA-style Giant Monogram / Wordmark + "Let's talk about it!" CTA */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#F5F4F0]/15 pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="font-display text-6xl font-extrabold leading-none tracking-[-0.05em] text-[#F5F4F0] sm:text-8xl">
              {BRAND_ASSETS.wordmarkPrimary}
              <span className="text-accent">:</span>
              {BRAND_ASSETS.wordmarkYear.slice(-2)}
            </p>
            <p className="mt-3 text-xs font-mono uppercase tracking-[0.18em] text-[#F5F4F0]/55">
              {SITE_CONFIG.themeStatus} · {SITE_CONFIG.dateLabel} (Tentative)
            </p>
          </div>

          <div className="flex items-center justify-between gap-6 lg:justify-end">
            <p className="max-w-xs font-display text-2xl font-bold leading-tight tracking-tight text-[#F5F4F0] sm:text-3xl">
              An idea, a partnership?{" "}
              <span className="text-[#F5F4F0]/75">Let&apos;s talk about it!</span>
            </p>
            <a
              href={SPONSOR_FORM_URL}
              {...EXTERNAL_LINK_PROPS}
              aria-label="Become a Sponsor"
              data-cursor="magnetic"
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F5F4F0] text-[#0B0B0C] transition-transform duration-300 hover:scale-105 hover:bg-highlight"
            >
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 4-Column Architectural Grid: CONTACT | NAVIGATION | SOCIAL NETWORKS | NEWSLETTER */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          {/* 1. Contact */}
          <div className="space-y-4 lg:col-span-3">
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5F4F0]/55">
              Contact
            </h2>
            <div className="space-y-1 text-sm leading-relaxed text-[#F5F4F0]/85">
              <p>{SITE_CONFIG.hostInstitute}</p>
              <p>Venue: {SITE_CONFIG.venueShort}</p>
              <p className="pt-2">
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="transition-colors hover:text-highlight"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </p>
              <p className="text-[#F5F4F0]/65">{SITE_CONFIG.dateLabel} (Tentative)</p>
            </div>
          </div>

          {/* 2. Navigation (includes Home, About, Sponsors, Events, Schedule, Gallery, Team, Contact) */}
          <div className="space-y-4 lg:col-span-3">
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5F4F0]/55">
              Navigation
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-lg font-medium tracking-tight text-[#F5F4F0]/90 sm:grid-cols-1 sm:text-xl">
              {SITE_CONFIG.navItems.map((item) => (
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

          {/* 3. Social Networks */}
          <div className="space-y-4 lg:col-span-2">
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5F4F0]/55">
              Social Networks
            </h2>
            <ul className="space-y-2 text-sm text-[#F5F4F0]/85">
              {SITE_CONFIG.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...EXTERNAL_LINK_PROPS}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-highlight"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Newsletter / Partner Updates */}
          <div className="space-y-4 lg:col-span-4">
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5F4F0]/55">
              Newsletter
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#F5F4F0]/80">
              Follow the latest {SITE_CONFIG.name} announcements, theme reveal dates, and partner updates.
            </p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-highlight/40 bg-highlight/10 px-4 py-2 text-xs font-medium text-highlight">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Subscribed for {SITE_CONFIG.name} updates (preview).
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex items-center overflow-hidden rounded-md border border-[#F5F4F0]/20 bg-[#141416] p-1 focus-within:border-[#F5F4F0]/50"
              >
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="min-w-0 flex-1 bg-transparent px-3 py-2 text-xs text-[#F5F4F0] placeholder:text-[#F5F4F0]/45 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-sm bg-[#F5F4F0] px-4 py-2 text-xs font-semibold text-[#0B0B0C] transition-colors hover:bg-highlight"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#F5F4F0]/15 pt-6 text-xs text-[#F5F4F0]/55 sm:flex-row sm:items-center">
          <p>© 2027 {SITE_CONFIG.name}. Placeholder build prior to theme reveal.</p>
          <div className="flex flex-wrap items-center gap-5">
            <TransitionLink href="/about" className="hover:text-[#F5F4F0]">
              About
            </TransitionLink>
            <TransitionLink href="/sponsors" className="hover:text-[#F5F4F0]">
              Sponsorships
            </TransitionLink>
            <TransitionLink href="/contact" className="hover:text-[#F5F4F0]">
              Contact
            </TransitionLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
