"use client";

import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import { useBeatClock } from "@/lib/motion";

export default function NotFound() {
  const beatSnapshot = useBeatClock("accent");
  const [aligned, setAligned] = useState(false);

  const platesAligned = aligned || beatSnapshot.isSam;

  return (
    <section
      onPointerMove={() => setAligned(true)}
      onPointerLeave={() => setAligned(false)}
      onClick={() => setAligned((v) => !v)}
      className="mx-auto flex min-h-[72vh] max-w-container flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8"
    >
      <div className="max-w-2xl space-y-6">
        <div className="flex justify-center">
          <Badge variant="highlight">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            Error 404 • Off-Register Print
          </Badge>
        </div>

        {/* Off-register risograph 404 plates snapping neatly on Beat 01 / pointer hover */}
        <div className="relative mx-auto flex h-32 items-center justify-center select-none sm:h-40">
          <span
            aria-hidden="true"
            className="font-display text-7xl font-extrabold tracking-[-0.05em] text-accent/80 transition-transform duration-fast sm:text-9xl"
            style={{
              transform: platesAligned ? "translate(0px, 0px)" : "translate(8px, -6px)",
            }}
          >
            404
          </span>
          <h1
            className="absolute inset-0 flex items-center justify-center font-display text-7xl font-extrabold tracking-[-0.05em] text-ink transition-transform duration-fast sm:text-9xl"
            style={{
              transform: platesAligned ? "translate(0px, 0px)" : "translate(-6px, 4px)",
            }}
          >
            404
          </h1>
        </div>

        <p className="font-display text-2xl font-bold text-ink">
          This print sheet pulled off-stage.
        </p>

        <p className="text-base leading-relaxed text-ink-muted">
          That route does not exist on {SITE_CONFIG.name}. Jump straight back to the main festival
          courtyard or review our 2027 sponsorship prospectus.
        </p>

        <div className="flex flex-col justify-center gap-3 pt-4 sm:flex-row">
          <Button href="/" variant="secondary" size="lg">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Button>
          <Button href="/sponsors" variant="outline" size="lg">
            Explore Sponsors
          </Button>
          <Button href={SPONSOR_FORM_URL} external variant="primary" size="lg" magnetic>
            Become a Sponsor
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
