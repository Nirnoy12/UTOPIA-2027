/**
 * UTOPIA 2027 — Centralized Motion Tokens
 * Shared named easing set (enter, exit, emphasized, spring) with zero linear UI motion.
 */

export const MOTION_TOKENS = {
  durations: {
    instant: 0.15,
    fast: 0.28,
    base: 0.55,
    slow: 0.85,
    cinematic: 1.1,
    preloaderDesktop: 1.0,
    preloaderMobile: 0.48,
  },
  easings: {
    // Named Framer Motion cubic-bezier tuples
    enter: [0.16, 1, 0.3, 1] as const,
    exit: [0.4, 0, 1, 1] as const,
    emphasized: [0.76, 0, 0.24, 1] as const,
    // GSAP equivalents
    gsapEnter: "power4.out",
    gsapExit: "power2.in",
    gsapEmphasized: "power4.inOut",
  },
  springs: {
    spring: { type: "spring" as const, stiffness: 360, damping: 28, mass: 0.8 },
    drawer: { type: "spring" as const, stiffness: 300, damping: 32 },
  },
  staggers: {
    splitLine: 0.075,
    card: 0.06,
    navItem: 0.045,
  },
  distances: {
    revealDesktopY: 28,
    revealMobileY: 14,
    magneticPull: 0.26,
    parallaxHero: 16,
  },
  breakpoints: {
    desktopQuery: "(min-width: 1024px) and (pointer: fine)",
    mobileQuery: "(max-width: 1023px), (pointer: coarse)",
    reducedMotionQuery: "(prefers-reduced-motion: reduce)",
  },
} as const;
