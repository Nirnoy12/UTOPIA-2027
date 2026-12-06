/**
 * UTOPIA 2027 — Centralized Motion Tokens
 * Physical print-press weight & shared easing family (enter, exit, emphasized, spring).
 */

export const MOTION_TOKENS = {
  durations: {
    instant: 0.15,
    fast: 0.28,
    base: 0.55,
    slow: 0.9,
    cinematic: 1.25,
    preloaderDesktop: 1.6,
    preloaderMobile: 0.95,
  },
  easings: {
    enter: [0.16, 1, 0.3, 1] as const,
    exit: [0.4, 0, 1, 1] as const,
    emphasized: [0.76, 0, 0.24, 1] as const,
    gsapEnter: "power4.out",
    gsapExit: "power2.in",
    gsapEmphasized: "power4.inOut",
  },
  springs: {
    spring: { type: "spring" as const, stiffness: 340, damping: 28, mass: 0.85 },
    drawer: { type: "spring" as const, stiffness: 300, damping: 32 },
  },
  staggers: {
    splitLine: 0.07,
    card: 0.06,
    navItem: 0.045,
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
