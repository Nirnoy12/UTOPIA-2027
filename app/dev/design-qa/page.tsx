import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ImageTextVariant, ImageWithText } from "@/components/ui/ImageWithText";
import { SectionHeading } from "@/components/ui/SectionHeading";

const IMAGE_VARIANTS: ImageTextVariant[] = [
  "overlay",
  "box",
  "blur",
  "floorFade",
  "scrim",
];

export default function DesignQAPage() {
  // Hidden in production builds
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <div className="mx-auto max-w-container space-y-20 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        as="h1"
        eyebrow="Internal Dev QA"
        title="Design System & Token Inspector"
        description="Hidden in production. Validates typography scale, color roles, sky-lit elevations 0–4, spacing rhythm, controls, and all 5 ImageWithText variants."
      />

      {/* 1. Typography Scale */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-ink">1. Typography Scale</h2>
        <Card elevation={1} className="space-y-5">
          <p className="font-display text-6xl font-bold tracking-[-0.04em] text-ink">
            Display — UTOPIA 2027
          </p>
          <h1 className="font-display text-5xl font-bold tracking-[-0.03em] text-ink">
            H1 — Flagship Cultural Festival
          </h1>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
            H2 — Section Heading Up-Pop
          </h2>
          <h3 className="font-display text-2xl font-semibold text-ink">
            H3 — Card Title Balance
          </h3>
          <h4 className="font-display text-lg font-semibold text-ink">
            H4 — Sub-Group Label
          </h4>
          <p className="max-w-[65ch] text-base leading-relaxed text-ink-muted">
            Body (65ch measure) — High-legibility Figtree UI copy engineered for effortless
            reading across desktop and mobile viewports.
          </p>
          <p className="text-xs text-ink-muted">Caption — Supporting detail & metadata</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
            Overline — Tracked Uppercase Accent
          </p>
        </Card>
      </section>

      {/* 2. Color Roles (60-30-10) */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-ink">2. Color Roles (60-30-10)</h2>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { name: "bg (60%)", cls: "bg-bg border-border" },
            { name: "surface (30%)", cls: "bg-surface border-border" },
            { name: "elevated", cls: "bg-surface-elevated border-border-strong" },
            { name: "accent (10%)", cls: "bg-accent text-accent-ink border-accent" },
            { name: "success", cls: "bg-status-success text-bg border-transparent" },
            { name: "error", cls: "bg-status-error text-bg border-transparent" },
          ].map((c) => (
            <div key={c.name} className={`rounded-lg border p-5 ${c.cls}`}>
              <p className="font-mono text-xs font-semibold">{c.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Sky-Lit Elevation Levels 0–4 */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-ink">3. Elevation Levels (0–4)</h2>
        <div className="grid gap-6 sm:grid-cols-5">
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <Card key={lvl} elevation={lvl}>
              <p className="font-mono text-xs text-accent">Level {lvl}</p>
              <p className="mt-2 text-sm text-ink-muted">Top sky highlight + layered drop.</p>
            </Card>
          ))}
        </div>
      </section>

      {/* 4. Interactive Controls */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-ink">4. Buttons, Badges & Inputs</h2>
        <Card elevation={1} className="space-y-6">
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary Sponsor CTA</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="neutral">Neutral</Badge>
            <Badge variant="accent">Accent</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="tba">TBA Status</Badge>
          </div>
          <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Default input state"
              className="h-11 rounded-md border border-border bg-bg px-3.5 text-sm text-ink focus:border-accent focus:outline-none"
            />
            <input
              type="text"
              defaultValue="Invalid input state"
              aria-invalid="true"
              className="h-11 rounded-md border border-status-error bg-bg px-3.5 text-sm text-ink focus:outline-none"
            />
          </div>
        </Card>
      </section>

      {/* 5. All 5 ImageWithText Variants */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-ink">
          5. ImageWithText Variants
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {IMAGE_VARIANTS.map((variant) => (
            <ImageWithText
              key={variant}
              src="/images/events/dance-crew.svg"
              alt={`Example ${variant} treatment`}
              width={1200}
              height={750}
              variant={variant}
              aspectClassName="aspect-[16/10]"
            >
              <Badge variant="accent">{variant}</Badge>
              <p className="mt-2 font-display text-lg font-bold text-ink">
                Legible Contrast Treatment
              </p>
            </ImageWithText>
          ))}
        </div>
      </section>
    </div>
  );
}
