"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useSkin } from "@/components/skins/SkinProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";

interface SponsorBannerProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
}

export function SponsorBanner({
  eyebrow = "Brand Partnerships Open",
  heading = "Put your brand at the heart of 15,000+ campus visitors.",
  description,
}: SponsorBannerProps) {
  const { skin } = useSkin();
  const Divider = skin.motifs.Divider;

  return (
    <section className="mx-auto max-w-container px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="relative overflow-hidden rounded-xl border-2 border-ink bg-surface shadow-elev-4">
        <Divider className="text-accent/70" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-16 h-64 w-64 rounded-full opacity-15 blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--color-accent) 0%, transparent 72%)",
          }}
        />
        <div className="relative z-10 flex flex-col justify-between gap-8 p-7 sm:p-11 lg:flex-row lg:items-center lg:p-14">
          <div className="max-w-[62ch] space-y-4">
            <Badge variant="highlight">{eyebrow}</Badge>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {heading}
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">
              {description || skin.copy.sectionIntros.sponsors}
            </p>
            <p className="font-mono text-xs text-ink-subtle">
              {SITE_CONFIG.dateLabel} (Tentative) • {SITE_CONFIG.venue}
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
            <Button
              href={SPONSOR_FORM_URL}
              external
              variant="primary"
              size="lg"
              magnetic
              cursorMode="magnetic"
            >
              Become a Sponsor
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="/sponsors" variant="secondary" size="lg" cursorMode="view">
              Explore Packages
              <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
