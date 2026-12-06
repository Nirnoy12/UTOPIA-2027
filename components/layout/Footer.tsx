import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface pb-24 pt-14 lg:pb-12">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-md border border-accent/40 bg-accent-soft font-display text-sm font-bold text-accent">
                {SITE_CONFIG.shortMark}
              </span>
              <h2 className="font-display text-lg font-bold tracking-[0.1em] text-ink">
                {SITE_CONFIG.name}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
              {SITE_CONFIG.tagline} {SITE_CONFIG.themeStatus}.
            </p>
            <div className="flex flex-wrap gap-2 font-mono text-xs text-ink-subtle">
              <span className="rounded-pill border border-border px-3 py-1">
                Date: {SITE_CONFIG.dateLabel} (Tentative)
              </span>
              <span className="rounded-pill border border-border px-3 py-1">
                Venue: {SITE_CONFIG.venueShort}
              </span>
            </div>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-subtle">
              Festival
            </h3>
            <ul className="space-y-2 text-sm text-ink-muted">
              {SITE_CONFIG.navItems.slice(0, 4).map((item) => (
                <li key={item.href}>
                  <TransitionLink href={item.href} className="transition-colors hover:text-ink">
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-subtle">
              Connect
            </h3>
            <ul className="space-y-2 text-sm text-ink-muted">
              {SITE_CONFIG.navItems.slice(4).map((item) => (
                <li key={item.href}>
                  <TransitionLink href={item.href} className="transition-colors hover:text-ink">
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
              {SITE_CONFIG.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...EXTERNAL_LINK_PROPS}
                    className="inline-flex items-center gap-1 transition-colors hover:text-accent"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-subtle">
              Partner With Us
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted">
              Lock in flagship stage visibility, brand stalls, and youth reach before slots fill.
            </p>
            <Button href={SPONSOR_FORM_URL} external variant="primary" size="sm">
              Become a Sponsor
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 font-mono text-xs text-ink-subtle sm:flex-row sm:items-center">
          <p>© 2027 {SITE_CONFIG.name}. Placeholder build prior to theme reveal.</p>
          <p>{SITE_CONFIG.contactEmail}</p>
        </div>
      </div>
    </footer>
  );
}
