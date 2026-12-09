import {
  ChhapaBorder,
  CourtyardPosterArt,
  FestivalSeal,
  KundGrid,
  TaalChakra,
  ToranFrame,
} from "@/components/motifs/FestivalMotifs";
import { HeroArtworkProps, MotifInteractiveProps } from "@/lib/skins/contract";
import { cn } from "@/lib/utils";

/* ============================================================================
 * 1. TRADITION MEETS TOMORROW (Default — Heritage Woodblock + Kinetic Phase)
 * ============================================================================ */
export function TraditionTomorrowRing({
  className,
  drawClass = "hero-motif-draw",
}: MotifInteractiveProps) {
  return (
    <div className={cn("relative", className)} aria-hidden="true">
      <TaalChakra className="h-full w-full text-ink" drawClass={drawClass} />
      {/* Subtle "Tomorrow" generative kinetic precision ticks */}
      <svg
        viewBox="0 0 360 360"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle
          cx="180"
          cy="180"
          r="174"
          stroke="var(--color-highlight)"
          strokeOpacity="0.6"
          strokeWidth="1.2"
          strokeDasharray="3 18"
          className={drawClass}
        />
        <line x1="180" y1="0" x2="180" y2="18" stroke="var(--color-accent)" strokeWidth="1.5" />
        <line x1="180" y1="342" x2="180" y2="360" stroke="var(--color-accent)" strokeWidth="1.5" />
        <line x1="0" y1="180" x2="18" y2="180" stroke="var(--color-accent)" strokeWidth="1.5" />
        <line x1="342" y1="180" x2="360" y2="180" stroke="var(--color-accent)" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function TraditionTomorrowHeroArt({ className }: HeroArtworkProps) {
  return (
    <div className={cn("relative h-full w-full", className)}>
      <CourtyardPosterArt className="h-full w-full" />
      <KundGrid className="pointer-events-none absolute inset-0 h-full w-full opacity-35" />
      {/* Micro "Tomorrow" telemetry registration ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-2.5 rounded-sm border border-ink/25 bg-surface-elevated/85 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-ink"
      >
        STAGE GRID • 22.6°N
      </span>
    </div>
  );
}

export const TRADITION_MOTIFS = {
  Crest: FestivalSeal,
  Divider: ChhapaBorder,
  CornerFrame: ToranFrame,
  InteractiveRing: TraditionTomorrowRing,
  HeroArtwork: TraditionTomorrowHeroArt,
};

/* ============================================================================
 * 2. BEYOND THE ORDINARY (Architectural Stepwell + Electric Cobalt Portals)
 * ============================================================================ */
function BeyondCrest({ className, label = "27" }: { className?: string; label?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={cn("select-none", className)}>
      <polygon
        points="10,4 54,4 60,10 60,54 54,60 10,60 4,54 4,10"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <polygon
        points="16,16 48,16 48,48 16,48"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
      />
      <text
        x="32"
        y="37"
        textAnchor="middle"
        fill="currentColor"
        fontSize="14"
        fontWeight="800"
        fontFamily="var(--font-display), sans-serif"
      >
        {label}
      </text>
    </svg>
  );
}

function BeyondDivider({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 960 20"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("h-4 w-full text-ink", className)}
    >
      <line x1="0" y1="10" x2="960" y2="10" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1" />
      <path d="M40 10 L56 2 L72 10 L56 18 Z" stroke="var(--color-accent)" strokeWidth="1.3" />
      <path d="M464 10 L480 2 L496 10 L480 18 Z" fill="var(--color-accent)" />
      <path d="M888 10 L904 2 L920 10 L904 18 Z" stroke="var(--color-accent)" strokeWidth="1.3" />
    </svg>
  );
}

function BeyondCornerFrame({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 22"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("w-full text-ink", className)}
    >
      <path d="M2 20 L2 6 L16 2 L344 2 L358 6 L358 20" stroke="currentColor" strokeWidth="1.3" />
      <line x1="24" y1="10" x2="336" y2="10" stroke="var(--color-accent)" strokeDasharray="10 6" strokeWidth="1.1" />
    </svg>
  );
}

function BeyondInteractiveRing({ className, drawClass = "hero-motif-draw" }: MotifInteractiveProps) {
  return (
    <svg viewBox="0 0 360 360" fill="none" aria-hidden="true" className={cn("select-none", className)}>
      <rect x="44" y="44" width="272" height="272" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.2" className={drawClass} />
      <rect x="78" y="78" width="204" height="204" stroke="var(--color-accent)" strokeOpacity="0.7" strokeWidth="1.6" transform="rotate(15 180 180)" className={drawClass} />
      <rect x="112" y="112" width="136" height="136" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.1" transform="rotate(45 180 180)" className={drawClass} />
      <circle cx="180" cy="180" r="14" fill="var(--color-accent)" />
    </svg>
  );
}

function BeyondHeroArt({ className }: HeroArtworkProps) {
  return (
    <svg viewBox="0 0 640 400" fill="none" aria-hidden="true" className={cn("h-full w-full", className)}>
      <rect width="640" height="400" fill="var(--color-bg)" />
      {/* Stepwell architectural terraced arches */}
      <path d="M40 340 L180 130 L460 130 L600 340 Z" fill="var(--color-surface)" stroke="var(--color-text)" strokeWidth="2" />
      <path d="M110 340 L220 175 L420 175 L530 340 Z" fill="var(--color-surface-elevated)" stroke="var(--color-text)" strokeWidth="1.5" />
      <path d="M185 340 L260 220 L380 220 L455 340 Z" fill="var(--color-accent)" fillOpacity="0.16" stroke="var(--color-accent)" strokeWidth="2" />
      <circle cx="320" cy="110" r="36" fill="var(--color-accent)" />
      <line x1="0" y1="340" x2="640" y2="340" stroke="var(--color-text)" strokeWidth="2.5" />
    </svg>
  );
}

export const BEYOND_MOTIFS = {
  Crest: BeyondCrest,
  Divider: BeyondDivider,
  CornerFrame: BeyondCornerFrame,
  InteractiveRing: BeyondInteractiveRing,
  HeroArtwork: BeyondHeroArt,
};

/* ============================================================================
 * 3. ECHOES OF EUPHORIA (Sunlit Courtyard Acoustic Echoes & Celebration Ribbons)
 * ============================================================================ */
function EuphoriaCrest({ className, label = "U27" }: { className?: string; label?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={cn("select-none", className)}>
      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="22" stroke="var(--color-accent)" strokeWidth="2" />
      <circle cx="32" cy="32" r="15" stroke="var(--color-highlight)" strokeWidth="1.2" strokeDasharray="3 3" />
      <text
        x="32"
        y="36"
        textAnchor="middle"
        fill="currentColor"
        fontSize="12"
        fontWeight="700"
        fontFamily="var(--font-display), sans-serif"
      >
        {label}
      </text>
    </svg>
  );
}

function EuphoriaDivider({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 960 24" fill="none" preserveAspectRatio="none" aria-hidden="true" className={cn("h-5 w-full text-accent", className)}>
      <path d="M0 12 Q80 2 160 12 T320 12 T480 12 T640 12 T800 12 T960 12" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
      <circle cx="480" cy="12" r="5" fill="var(--color-accent)" />
    </svg>
  );
}

function EuphoriaCornerFrame({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 20" fill="none" preserveAspectRatio="none" aria-hidden="true" className={cn("w-full text-accent", className)}>
      <path d="M12 18 Q90 2 180 10 Q270 18 348 4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function EuphoriaInteractiveRing({ className, drawClass = "hero-motif-draw" }: MotifInteractiveProps) {
  return (
    <svg viewBox="0 0 360 360" fill="none" aria-hidden="true" className={cn("select-none", className)}>
      {[168, 140, 112, 84, 56].map((r, i) => (
        <circle
          key={r}
          cx="180"
          cy="180"
          r={r}
          stroke={i % 2 === 0 ? "var(--color-accent)" : "var(--color-text)"}
          strokeOpacity={0.62 - i * 0.08}
          strokeWidth={i === 1 ? "2" : "1.3"}
          className={drawClass}
        />
      ))}
    </svg>
  );
}

function EuphoriaHeroArt({ className }: HeroArtworkProps) {
  return (
    <svg viewBox="0 0 640 400" fill="none" aria-hidden="true" className={cn("h-full w-full", className)}>
      <rect width="640" height="400" fill="var(--color-bg)" />
      <circle cx="320" cy="210" r="145" fill="var(--color-highlight-soft)" />
      <circle cx="320" cy="210" r="105" stroke="var(--color-accent)" strokeWidth="2.5" strokeOpacity="0.7" />
      <circle cx="320" cy="210" r="65" fill="var(--color-accent)" />
      <path d="M40 330 Q200 260 320 315 T600 285" stroke="var(--color-text)" strokeWidth="3" />
    </svg>
  );
}

export const EUPHORIA_MOTIFS = {
  Crest: EuphoriaCrest,
  Divider: EuphoriaDivider,
  CornerFrame: EuphoriaCornerFrame,
  InteractiveRing: EuphoriaInteractiveRing,
  HeroArtwork: EuphoriaHeroArt,
};

/* ============================================================================
 * 4. RETRO REIMAGINED (Cassette Spools, Zine Perforations & Vinyl Grooves)
 * ============================================================================ */
function RetroCrest({ className, label = "U27" }: { className?: string; label?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={cn("select-none", className)}>
      <rect x="6" y="10" width="52" height="44" rx="4" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2" />
      <circle cx="22" cy="32" r="7" stroke="var(--color-accent)" strokeWidth="1.8" />
      <circle cx="42" cy="32" r="7" stroke="var(--color-accent)" strokeWidth="1.8" />
      <text x="32" y="50" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="800">
        {label}
      </text>
    </svg>
  );
}

function RetroDivider({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 960 20" fill="none" preserveAspectRatio="none" aria-hidden="true" className={cn("h-4 w-full text-ink", className)}>
      <line x1="0" y1="10" x2="960" y2="10" stroke="currentColor" strokeWidth="1.4" strokeDasharray="8 6" />
      <circle cx="480" cy="10" r="4.5" fill="var(--color-accent)" />
    </svg>
  );
}

function RetroCornerFrame({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 18" fill="none" preserveAspectRatio="none" aria-hidden="true" className={cn("w-full text-ink", className)}>
      <rect x="4" y="4" width="352" height="10" rx="2" stroke="currentColor" strokeDasharray="5 4" strokeWidth="1.2" />
    </svg>
  );
}

function RetroInteractiveRing({ className, drawClass = "hero-motif-draw" }: MotifInteractiveProps) {
  return (
    <svg viewBox="0 0 360 360" fill="none" aria-hidden="true" className={cn("select-none", className)}>
      <circle cx="180" cy="180" r="160" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" className={drawClass} />
      <circle cx="180" cy="180" r="136" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="12 6" className={drawClass} />
      <circle cx="180" cy="180" r="108" stroke="var(--color-accent)" strokeWidth="2.4" className={drawClass} />
      <circle cx="180" cy="180" r="46" fill="var(--color-surface-elevated)" stroke="currentColor" strokeWidth="2" />
      <circle cx="180" cy="180" r="10" fill="var(--color-accent)" />
    </svg>
  );
}

function RetroHeroArt({ className }: HeroArtworkProps) {
  return (
    <svg viewBox="0 0 640 400" fill="none" aria-hidden="true" className={cn("h-full w-full", className)}>
      <rect width="640" height="400" fill="var(--color-bg)" />
      {/* Stylized Cassette + Vinyl Jacket Illustration */}
      <rect x="85" y="70" width="470" height="260" rx="18" fill="var(--color-surface)" stroke="var(--color-text)" strokeWidth="3" />
      <rect x="135" y="120" width="370" height="105" rx="12" fill="var(--color-surface-elevated)" stroke="var(--color-text)" strokeWidth="2" />
      <circle cx="220" cy="172" r="34" fill="var(--color-accent)" stroke="var(--color-text)" strokeWidth="2" />
      <circle cx="420" cy="172" r="34" fill="var(--color-accent)" stroke="var(--color-text)" strokeWidth="2" />
      <rect x="275" y="156" width="90" height="32" rx="4" fill="var(--color-bg)" stroke="var(--color-text)" strokeWidth="1.5" />
      <path d="M165 330 L195 275 H445 L475 330 Z" fill="var(--color-text)" fillOpacity="0.1" stroke="var(--color-text)" strokeWidth="2" />
    </svg>
  );
}

export const RETRO_MOTIFS = {
  Crest: RetroCrest,
  Divider: RetroDivider,
  CornerFrame: RetroCornerFrame,
  InteractiveRing: RetroInteractiveRing,
  HeroArtwork: RetroHeroArt,
};

/* ============================================================================
 * 5. A SYMPHONY OF DREAMS (Twilight Indigo Staves & Burnished Brass Notes)
 * ============================================================================ */
function SymphonyCrest({ className, label = "U27" }: { className?: string; label?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={cn("select-none", className)}>
      <circle cx="32" cy="32" r="26" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
      <path d="M10 38 Q32 14 54 38" stroke="var(--color-accent)" strokeWidth="1.8" />
      <circle cx="32" cy="24" r="4" fill="var(--color-accent)" />
      <text x="32" y="50" textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="600" fontFamily="var(--font-display), serif">
        {label}
      </text>
    </svg>
  );
}

function SymphonyDivider({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 960 28" fill="none" preserveAspectRatio="none" aria-hidden="true" className={cn("h-6 w-full text-ink", className)}>
      {[6, 10, 14, 18, 22].map((y, idx) => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2="960"
          y2={y}
          stroke={idx === 2 ? "var(--color-accent)" : "currentColor"}
          strokeOpacity={idx === 2 ? 0.6 : 0.2}
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

function SymphonyCornerFrame({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 18" fill="none" preserveAspectRatio="none" aria-hidden="true" className={cn("w-full text-accent", className)}>
      <path d="M8 14 Q180 2 352 14" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function SymphonyInteractiveRing({ className, drawClass = "hero-motif-draw" }: MotifInteractiveProps) {
  return (
    <svg viewBox="0 0 360 360" fill="none" aria-hidden="true" className={cn("select-none", className)}>
      <circle cx="180" cy="180" r="158" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" className={drawClass} />
      <circle cx="180" cy="180" r="144" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" className={drawClass} />
      <circle cx="180" cy="180" r="130" stroke="var(--color-accent)" strokeOpacity="0.8" strokeWidth="1.6" className={drawClass} />
      <path d="M50 180 Q180 70 310 180 Q180 290 50 180 Z" stroke="var(--color-accent)" strokeOpacity="0.4" strokeWidth="1.2" className={drawClass} />
    </svg>
  );
}

function SymphonyHeroArt({ className }: HeroArtworkProps) {
  return (
    <svg viewBox="0 0 640 400" fill="none" aria-hidden="true" className={cn("h-full w-full", className)}>
      <rect width="640" height="400" fill="var(--color-bg)" />
      {[120, 150, 180, 210, 240].map((y, idx) => (
        <path
          key={y}
          d={`M0 ${y} Q180 ${y - 34} 320 ${y} T640 ${y}`}
          stroke={idx === 2 ? "var(--color-accent)" : "var(--color-text)"}
          strokeOpacity={idx === 2 ? 0.85 : 0.28}
          strokeWidth={idx === 2 ? "2.2" : "1.2"}
        />
      ))}
      <circle cx="430" cy="145" r="22" fill="var(--color-accent)" />
      <circle cx="215" cy="195" r="14" stroke="var(--color-text)" strokeWidth="2" />
      <path d="M500 295 A90 90 0 0 0 560 120" stroke="var(--color-accent)" strokeWidth="2" />
    </svg>
  );
}

export const SYMPHONY_MOTIFS = {
  Crest: SymphonyCrest,
  Divider: SymphonyDivider,
  CornerFrame: SymphonyCornerFrame,
  InteractiveRing: SymphonyInteractiveRing,
  HeroArtwork: SymphonyHeroArt,
};
