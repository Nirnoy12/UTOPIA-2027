import type { ComponentType } from "react";

export type ThemeSkinId =
  | "tradition-meets-tomorrow"
  | "beyond-the-ordinary"
  | "echoes-of-euphoria"
  | "retro-reimagined"
  | "a-symphony-of-dreams";

export type MotionTempKey =
  | "measured-press"
  | "elastic-precision"
  | "buoyant-flow"
  | "snappy-analog"
  | "legato-drift";

export type MotionWeightKey = "heavy" | "crisp" | "weightless" | "tactile" | "lyrical";

export type CursorShapeKey =
  | "seal-dot"
  | "crosshair-diamond"
  | "halo-ring"
  | "vinyl-needle"
  | "baton-tip";

export type GrainTextureType =
  | "cotton-risograph"
  | "limestone"
  | "linen-weave"
  | "halftone-pulp"
  | "cold-press-vellum";

export interface MotifInteractiveProps {
  className?: string;
  drawClass?: string;
  reactiveEnergy?: number;
  beatProgress?: number;
}

export interface HeroArtworkProps {
  className?: string;
  interactive?: boolean;
}

export interface ThemeSkin {
  id: ThemeSkinId;
  label: string;
  shortLabel: string;
  tagline: string;

  /** Strict 60-30-10 HSL palette (max 3 core colors + optional sparse ticket highlight + grain) */
  palette: {
    canvas: {
      h: number;
      s: number;
      l: number;
      surfaceHsl: string;
      elevatedHsl: string;
      borderHsl: string;
      borderStrongHsl: string;
      themeColorHex: string;
    };
    ink: {
      h: number;
      s: number;
      l: number;
      mutedHsl: string;
      subtleHsl: string;
      invertedHsl: string;
    };
    accent: {
      h: number;
      s: number;
      l: number;
      hoverHsl: string;
      onAccentHsl: string;
      softHsla: string;
    };
    highlight: {
      h: number;
      s: number;
      l: number;
      onHighlightHsl: string;
      softHsla: string;
    };
    grain: {
      enabled: boolean;
      opacity: number;
      blendMode: "multiply" | "soft-light" | "overlay";
      textureType: GrainTextureType;
    };
  };

  /** Max 2 open-license Google font families, <= 3 weights each */
  fonts: {
    displayFamily: string;
    bodyFamily: string;
    displayVar: string;
    bodyVar: string;
    displayWeights: [number, number, number];
    bodyWeights: [number, number, number];
    displayLeading: number;
    displayTracking: string;
    uppercaseDisplay?: boolean;
  };

  /** Swappable motif artwork slots (zero invented logo replacement) */
  motifs: {
    Crest: ComponentType<{ className?: string; label?: string }>;
    Divider: ComponentType<{ className?: string }>;
    CornerFrame: ComponentType<{ className?: string }>;
    InteractiveRing: ComponentType<MotifInteractiveProps>;
    HeroArtwork: ComponentType<HeroArtworkProps>;
  };

  /** Image frame treatment plugged into <ImageWithText /> */
  imageTreatment: {
    frameStyle:
      | "deckle-woodblock"
      | "chamfer-gallery"
      | "sunlit-halo"
      | "zine-perforation"
      | "vellum-mat";
    cssFilter: string;
    scrimColorHsla: string;
    duotoneInkVar: string;
    duotonePaperVar: string;
  };

  /** Theme-proof playable instrument skinning (shared physics + Web Audio synth profiles) */
  playable: {
    instrumentTitle: string;
    instrumentSubtitle: string;
    strings: {
      count: number;
      labels: string[];
      tuningHz: number[];
      waveProfile:
        | "plucked-tanpura-fm"
        | "crystalline-bell"
        | "warm-supersaw-pad"
        | "analog-tape-key"
        | "concert-harp";
      strokeStyle:
        | "spun-cotton"
        | "laser-hairline"
        | "glow-filament"
        | "cassette-ribbon"
        | "brass-wire";
    };
    pads: {
      count: number;
      labels: string[];
      shape:
        | "circular-drum"
        | "faceted-tile"
        | "radial-wave"
        | "vinyl-cue"
        | "key-hammer";
      synthPreset:
        | "tabla-dhol-membrane"
        | "kinetic-modular-perc"
        | "euphoric-sub-chime"
        | "lofi-break-kit"
        | "timpani-celesta";
      rippleStyle:
        | "ink-ring"
        | "geometric-echo"
        | "aurora-bloom"
        | "concentric-groove"
        | "staff-wave";
    };
  };

  /** Skin-specific GPU motion personality & global Taal BeatClock tempo */
  motion: {
    tempo: MotionTempKey;
    weight: MotionWeightKey;
    beatClock: {
      bpm: number;
      beatsPerCycle: 16;
      accentBeats: readonly number[];
    };
    durations: {
      instant: number;
      fast: number;
      base: number;
      slow: number;
      preloaderDesktop: number;
      preloaderMobile: number;
    };
    easings: {
      press: readonly [number, number, number, number];
      settle: readonly [number, number, number, number];
      whip: readonly [number, number, number, number];
      inkSpread: readonly [number, number, number, number];
      drift: readonly [number, number, number, number];
      gsapPress: string;
      gsapSettle: string;
      gsapWhip: string;
      gsapInkSpread: string;
    };
    spring: {
      stiffness: number;
      damping: number;
      mass: number;
    };
    staggerLine: number;
    staggerSpatialStep: number;
    cursorShape: CursorShapeKey;
    routeWipeStyle:
      | "selvedge-peel"
      | "chamfer-slice"
      | "radial-iris"
      | "perforation-tear"
      | "stave-curtain";
  };

  /** Copy tokens kept inside skin & /data — zero hardcoded strings in UI components */
  copy: {
    themeName: string;
    themeBadge: string;
    heroEyebrow: string;
    subheadline: string;
    marqueeLine: string;
    posterCaption: string;
    sectionIntros: {
      about: string;
      playable: string;
      events: string;
      sponsors: string;
    };
  };

  logoSlot: {
    preferredPlacement:
      | "editorial-left"
      | "diagonal-portal"
      | "orbit-center"
      | "broadsheet-stamp"
      | "stave-rest";
    defaultVariant: "lockup" | "wordmark" | "compact" | "monogram";
  };
}
