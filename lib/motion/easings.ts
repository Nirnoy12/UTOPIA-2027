import { ThemeSkin } from "@/lib/skins/contract";

/**
 * UTOPIA 2027 — Named Motion Easings & Legacy MOTION_TOKENS Bridge
 * Zero default CSS ease / linear UI motion. Skin-overridable via ThemeSkin.motion.
 */

export const NAMED_EASINGS = {
  press: {
    bezier: [0.16, 1, 0.3, 1] as const,
    css: "cubic-bezier(0.16, 1, 0.3, 1)",
    gsap: "power4.out",
    description: "Heavy woodblock press-plate deceleration",
  },
  settle: {
    bezier: [0.22, 1, 0.36, 1] as const,
    css: "cubic-bezier(0.22, 1, 0.36, 1)",
    gsap: "power3.out",
    description: "Calm editorial rest for labels and tiles",
  },
  whip: {
    bezier: [0.85, 0, 0.15, 1] as const,
    css: "cubic-bezier(0.85, 0, 0.15, 1)",
    gsap: "expo.inOut",
    description: "High-velocity asymmetric sweep for cuts & wipes",
  },
  inkSpread: {
    bezier: [0.19, 1, 0.22, 1] as const,
    css: "cubic-bezier(0.19, 1, 0.22, 1)",
    gsap: "expo.out",
    description: "Expanding radial iris & ink-mask bloom",
  },
  drift: {
    bezier: [0.37, 0, 0.63, 1] as const,
    css: "cubic-bezier(0.37, 0, 0.63, 1)",
    gsap: "sine.inOut",
    description: "Ambient stage breathing and calm drifts",
  },
  elasticStep: {
    bezier: [0.34, 1.45, 0.64, 1] as const,
    css: "cubic-bezier(0.34, 1.45, 0.64, 1)",
    gsap: "back.out(1.45)",
    description: "Damped overshoot for clock hands and tier pedestals",
  },
} as const;

export type NamedEasingKey = keyof typeof NAMED_EASINGS;

export const MOTION_TOKENS = {
  durations: {
    instant: 0.14,
    fast: 0.28,
    base: 0.55,
    slow: 0.88,
    cinematic: 1.25,
    preloaderDesktop: 1.55,
    preloaderMobile: 0.9,
  },
  easings: {
    enter: NAMED_EASINGS.press.bezier,
    exit: [0.4, 0, 1, 1] as const,
    emphasized: NAMED_EASINGS.whip.bezier,
    gsapEnter: NAMED_EASINGS.press.gsap,
    gsapExit: "power2.in",
    gsapEmphasized: NAMED_EASINGS.whip.gsap,
  },
  springs: {
    spring: { type: "spring" as const, stiffness: 340, damping: 28, mass: 0.85 },
    drawer: { type: "spring" as const, stiffness: 300, damping: 32 },
  },
  staggers: {
    splitLine: 0.065,
    card: 0.055,
    navItem: 0.045,
    spatialStep: 0.045,
  },
  distances: {
    revealDesktopY: 32,
    revealMobileY: 16,
    magneticPull: 0.24,
    parallaxHero: 18,
  },
  breakpoints: {
    desktopQuery: "(min-width: 1024px) and (pointer: fine)",
    mobileQuery: "(max-width: 1023px), (pointer: coarse)",
    reducedMotionQuery: "(prefers-reduced-motion: reduce)",
  },
} as const;

export function getSkinMotionConfig(skin: ThemeSkin) {
  return {
    bpm: skin.motion.beatClock.bpm,
    beatsPerCycle: skin.motion.beatClock.beatsPerCycle,
    durations: skin.motion.durations,
    easings: skin.motion.easings,
    spring: skin.motion.spring,
    staggerLine: skin.motion.staggerLine,
    staggerSpatialStep: skin.motion.staggerSpatialStep,
    cursorShape: skin.motion.cursorShape,
    routeWipeStyle: skin.motion.routeWipeStyle,
  };
}
