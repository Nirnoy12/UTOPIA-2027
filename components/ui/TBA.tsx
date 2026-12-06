import { ArrowUpRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SPONSOR_FORM_URL } from "@/data/site";
import { cn } from "@/lib/utils";

interface TBAProps {
  title?: string;
  description?: string;
  badgeText?: string;
  showSponsorCta?: boolean;
  className?: string;
}

export function TBA({
  title = "Details Announcing Soon",
  description = "We are locking in the 2027 edition specifics. Check back soon or partner early to shape this stage.",
  badgeText = "TBA — 2027 Edition",
  showSponsorCta = false,
  className,
}: TBAProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border border-dashed border-border-strong bg-surface/80 p-6 sm:p-8",
        className
      )}
    >
      <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <div className="space-y-2.5">
          <Badge variant="tba">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            {badgeText}
          </Badge>
          <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
            {title}
          </h3>
          <p className="max-w-xl text-sm leading-relaxed text-ink-muted">{description}</p>
        </div>

        {showSponsorCta && (
          <Button href={SPONSOR_FORM_URL} external variant="outline" size="sm" className="shrink-0">
            Become a Sponsor
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  );
}
