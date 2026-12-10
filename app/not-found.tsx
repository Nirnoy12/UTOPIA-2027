"use client";

import { useState } from "react";
import { ArrowLeft, Compass } from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { Button } from "@/components/ui/Button";
import { SPONSOR_FORM_URL } from "@/data/site";

export default function NotFound() {
  const [aligned, setAligned] = useState(false);

  return (
    <section
      onPointerMove={() => setAligned(true)}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#070910] px-6 py-28 text-center text-[#fcf6ea]"
    >
      <RouteIntro variant="prism-glitch" chapterCode="404" label="Signal Lost" />

      <div className="relative flex flex-col items-center">
        <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-highlight">
          Stage Signal Misregistered
        </span>

        {/* Chromatic Prism Split Display */}
        <button
          type="button"
          onClick={() => setAligned((p) => !p)}
          aria-label="Toggle 404 prism alignment"
          className="relative my-6 select-none font-display font-extrabold leading-none tracking-[-0.05em]"
          style={{ fontSize: "clamp(6rem, 22vw, 15rem)" }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 text-accent mix-blend-screen transition-transform duration-500"
            style={{
              transform: aligned ? "translate(0px, 0px)" : "translate(-12px, -6px)",
            }}
          >
            404
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 text-highlight mix-blend-screen transition-transform duration-500"
            style={{
              transform: aligned ? "translate(0px, 0px)" : "translate(12px, 6px)",
            }}
          >
            404
          </span>
          <span className="relative text-[#fcf6ea]">404</span>
        </button>

        <h1 className="font-display text-2xl font-bold tracking-tight sm:text-4xl">
          This stage wing hasn’t been built yet.
        </h1>
        <p className="mt-2 max-w-md text-sm text-[#fcf6ea]/75">
          Move your pointer or tap the prism numerals above, or head straight back to the main courtyard or sponsor portal.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            href="/"
            variant="outline"
            size="lg"
            className="!rounded-full !border-[#fcf6ea]/25 !bg-[#fcf6ea]/5 !text-[#fcf6ea] hover:!border-highlight hover:!text-highlight"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return To Courtyard
          </Button>
          <Button
            href={SPONSOR_FORM_URL}
            external
            variant="primary"
            size="lg"
            className="!rounded-full !border-0 !bg-accent !text-[#fcf6ea] hover:!bg-highlight hover:!text-[#07090f]"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Become a Sponsor
          </Button>
        </div>
      </div>
    </section>
  );
}
