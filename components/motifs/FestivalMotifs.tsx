import { cn } from "@/lib/utils";

/**
 * 1. TaalChakra — 16-beat rhythmic acoustic ring grounded in Indian rhythm cycles.
 */
export function TaalChakra({
  className,
  drawClass = "motif-draw",
  showCenterDot = true,
}: {
  className?: string;
  drawClass?: string;
  showCenterDot?: boolean;
}) {
  const beats = Array.from({ length: 16 }, (_, i) => (i * 360) / 16);

  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
      className={cn("select-none", className)}
    >
      <circle
        cx="180"
        cy="180"
        r="164"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.2"
        className={drawClass}
      />
      <circle
        cx="180"
        cy="180"
        r="134"
        stroke="var(--color-accent)"
        strokeOpacity="0.65"
        strokeWidth="1.6"
        className={drawClass}
      />
      <circle
        cx="180"
        cy="180"
        r="88"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.1"
        strokeDasharray="6 6"
      />
      {beats.map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const inner = idx % 4 === 0 ? 116 : 126;
        const outer = idx % 4 === 0 ? 152 : 142;
        const x1 = 180 + Math.cos(rad) * inner;
        const y1 = 180 + Math.sin(rad) * inner;
        const x2 = 180 + Math.cos(rad) * outer;
        const y2 = 180 + Math.sin(rad) * outer;
        return (
          <line
            key={deg}
            x1={x1.toFixed(1)}
            y1={y1.toFixed(1)}
            x2={x2.toFixed(1)}
            y2={y2.toFixed(1)}
            stroke={idx % 4 === 0 ? "var(--color-accent)" : "var(--color-highlight)"}
            strokeWidth={idx % 4 === 0 ? "2" : "1.3"}
            strokeLinecap="round"
            className={drawClass}
          />
        );
      })}
      <polygon
        points="180,104 246,180 180,256 114,180"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1.2"
        className={drawClass}
      />
      {showCenterDot && (
        <>
          <circle cx="180" cy="180" r="10" fill="var(--color-highlight)" />
          <circle cx="180" cy="180" r="4" fill="var(--color-accent)" />
        </>
      )}
    </svg>
  );
}

/**
 * 2. ChhapaBorder — Hand-cut woodblock textile selvedge divider.
 */
export function ChhapaBorder({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("w-full overflow-hidden text-border-strong", className)}
    >
      <svg viewBox="0 0 1200 18" preserveAspectRatio="none" className="h-4 w-full" fill="none">
        <defs>
          <pattern id="chhapa-diamond" width="24" height="18" patternUnits="userSpaceOnUse">
            <path
              d="M0 9 L12 2 L24 9 L12 16 Z"
              stroke="currentColor"
              strokeOpacity="0.45"
              strokeWidth="1.1"
            />
            <circle cx="12" cy="9" r="2" fill="var(--color-accent)" fillOpacity="0.7" />
          </pattern>
        </defs>
        <rect width="1200" height="18" fill="url(#chhapa-diamond)" />
      </svg>
    </div>
  );
}

/**
 * 3. ToranFrame — Architectural scalloped pavilion header motif.
 */
export function ToranFrame({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 26"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
      className={cn("w-full", className)}
    >
      <path
        d="M0 2H420 M0 2 C30 24, 60 24, 90 2 C120 24, 150 24, 180 2 C210 24, 240 24, 270 2 C300 24, 330 24, 360 2 C390 24, 410 24, 420 2"
        stroke="var(--color-accent)"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {[45, 135, 225, 315, 390].map((cx) => (
        <circle key={cx} cx={cx} cy="16" r="2.6" fill="var(--color-highlight)" />
      ))}
    </svg>
  );
}

/**
 * 4. FestivalSeal — Hand-stamped edition mark (secular cultural seal).
 */
export function FestivalSeal({
  label = "U'27",
  fillBg = false,
  className,
}: {
  label?: string;
  fillBg?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 88 88" fill="none" aria-hidden="true" className={cn("h-14 w-14", className)}>
      {fillBg && <circle cx="44" cy="44" r="42" fill="var(--color-bg)" />}
      <circle
        cx="44"
        cy="44"
        r="39"
        stroke="var(--color-accent)"
        strokeWidth="1.75"
        strokeDasharray="4 3"
      />
      <circle cx="44" cy="44" r="32" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
      <text
        x="44"
        y="50"
        textAnchor="middle"
        fill="var(--color-accent)"
        fontFamily="var(--font-display), Georgia, serif"
        fontSize="20"
        fontWeight="700"
        letterSpacing="-0.03em"
      >
        {label}
      </text>
    </svg>
  );
}

/**
 * 5. KundGrid — Stepwell architectural rhythm backdrop lines.
 */
export function KundGrid({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <g stroke="currentColor" strokeOpacity="0.08" strokeWidth="1">
        <rect x="40" y="40" width="720" height="420" />
        <rect x="85" y="75" width="630" height="350" />
        <rect x="130" y="110" width="540" height="280" />
        <line x1="400" y1="40" x2="400" y2="460" />
        <line x1="40" y1="250" x2="760" y2="250" />
      </g>
    </svg>
  );
}

/**
 * 6. CourtyardPosterArt — Rich woodblock & risograph stage broadsheet illustration
 * featuring triple pavilion arches, halftone marigold sun, acoustic soundwaves,
 * hanging stage lanterns, and tiered courtyard steps.
 */
export function CourtyardPosterArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 360"
      fill="none"
      aria-hidden="true"
      className={cn("h-full w-full select-none", className)}
    >
      <defs>
        <pattern id="halftone-sun" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="1.4" fill="var(--color-accent)" fillOpacity="0.22" />
        </pattern>
      </defs>

      {/* Warm paper ground */}
      <rect width="560" height="360" fill="var(--color-surface)" />

      {/* Architectural Horizon & Colonnade Backdrop */}
      <g stroke="var(--color-text)" strokeOpacity="0.14" strokeWidth="1">
        <line x1="24" y1="48" x2="536" y2="48" />
        <line x1="24" y1="274" x2="536" y2="274" />
        <line x1="76" y1="48" x2="76" y2="274" />
        <line x1="484" y1="48" x2="484" y2="274" />
      </g>

      {/* Sunlit Marigold Risograph Disc + Halftone Overlay */}
      <circle cx="280" cy="158" r="96" fill="var(--color-highlight)" fillOpacity="0.9" />
      <circle cx="280" cy="158" r="96" fill="url(#halftone-sun)" />
      <circle
        cx="280"
        cy="158"
        r="116"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
        strokeDasharray="5 5"
      />

      {/* Triple Scalloped Pavilion Arches */}
      <path
        d="M58 292 V132 C58 76, 174 76, 174 132 V292"
        stroke="var(--color-text)"
        strokeWidth="1.75"
        fill="none"
      />
      <path
        d="M386 292 V132 C386 76, 502 76, 502 132 V292"
        stroke="var(--color-text)"
        strokeWidth="1.75"
        fill="none"
      />
      <path
        d="M150 292 V112 C150 42, 410 42, 410 112 V292"
        stroke="var(--color-accent)"
        strokeWidth="2.5"
        fill="none"
      />

      {/* Stage Lantern Drops */}
      {[116, 280, 444].map((x, idx) => (
        <g key={x}>
          <line x1={x} y1="48" x2={x} y2={idx === 1 ? "74" : "96"} stroke="var(--color-text)" strokeWidth="1.2" />
          <polygon
            points={`${x},${idx === 1 ? 74 : 96} ${x - 7},${idx === 1 ? 88 : 110} ${x + 7},${idx === 1 ? 88 : 110}`}
            fill={idx === 1 ? "var(--color-accent)" : "var(--color-text)"}
          />
        </g>
      ))}

      {/* Spotlight Cones */}
      <polygon points="180,62 248,274 206,274" fill="var(--color-bg)" fillOpacity="0.22" />
      <polygon points="380,62 354,274 312,274" fill="var(--color-bg)" fillOpacity="0.22" />

      {/* Acoustic Percussion & Vocal Waveforms */}
      <path
        d="M68 214 C140 176, 210 248, 280 212 C350 176, 420 246, 492 214"
        stroke="var(--color-text)"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M68 232 C140 198, 210 262, 280 230 C350 198, 420 260, 492 232"
        stroke="var(--color-accent)"
        strokeWidth="2"
        fill="none"
      />

      {/* Ensemble Performers & Percussionist Silhouettes on Raised Dais */}
      <g fill="var(--color-text)">
        <circle cx="212" cy="182" r="8.5" />
        <path d="M212 193 C200 202, 195 224, 193 246 H231 C229 224, 224 202, 212 193 Z" />
        <path d="M184 202 L212 198 L236 184" stroke="var(--color-text)" strokeWidth="3" strokeLinecap="round" />
      </g>

      <g fill="var(--color-accent)">
        <circle cx="280" cy="172" r="9.5" />
        <path d="M280 184 C266 196, 260 220, 258 246 H302 C300 220, 294 196, 280 184 Z" />
        <path d="M248 188 L280 192 L312 174" stroke="var(--color-accent)" strokeWidth="3.2" strokeLinecap="round" />
      </g>

      <g fill="var(--color-text)">
        <circle cx="348" cy="184" r="8.5" />
        <path d="M348 195 C336 204, 331 224, 329 246 H367 C365 224, 360 204, 348 195 Z" />
        {/* Acoustic instrument arc */}
        <ellipse cx="356" cy="218" rx="14" ry="8" transform="rotate(-14 356 218)" fill="var(--color-accent)" />
      </g>

      {/* Stepwell Courtyard Audience Tiers */}
      <rect x="44" y="274" width="472" height="12" fill="var(--color-surface-elevated)" stroke="var(--color-text)" strokeWidth="1.5" />
      <rect x="30" y="290" width="500" height="14" fill="var(--color-bg)" stroke="var(--color-text)" strokeWidth="1.75" />
      <rect x="16" y="308" width="528" height="16" fill="var(--color-text)" />
      <text
        x="280"
        y="320"
        textAnchor="middle"
        fill="var(--color-highlight)"
        fontFamily="var(--font-sans), system-ui, sans-serif"
        fontSize="9.5"
        fontWeight="700"
        letterSpacing="3"
      >
        MAIN COURTYARD &amp; OPEN STAGE
      </text>
    </svg>
  );
}
