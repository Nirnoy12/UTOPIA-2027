import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[72vh] max-w-container flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-6">
        <Badge variant="accent">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          Error 404 • Off-Stage
        </Badge>

        <h1 className="font-display text-6xl font-bold tracking-[-0.04em] text-ink sm:text-8xl">
          4<span className="text-accent">0</span>4
        </h1>

        <p className="font-display text-2xl font-semibold text-ink">
          This stage hasn&apos;t been built yet.
        </p>

        <p className="text-base leading-relaxed text-ink-muted">
          The page you requested does not exist on {SITE_CONFIG.name}. Jump back to the
          main festival lineup or explore 2027 sponsorship tiers.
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
