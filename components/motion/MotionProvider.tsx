"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { MOTION_TOKENS } from "@/lib/motion";
import { useDeviceTier } from "@/lib/useDeviceTier";
import { SITE_CONFIG } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

interface MotionContextValue {
  preloaderDone: boolean;
  setPreloaderDone: (done: boolean) => void;
  navigateWithTransition: (href: string) => void;
  isTransitioning: boolean;
}

const MotionContext = createContext<MotionContextValue>({
  preloaderDone: true,
  setPreloaderDone: () => {},
  navigateWithTransition: () => {},
  isTransitioning: false,
});

export function useMotionSystem() {
  return useContext(MotionContext);
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { tier, enableLenis, prefersReducedMotion, hydrated } = useDeviceTier();

  // Start false on initial mount so first-visit preloader plays smoothly,
  // then immediately resolves for repeat routes or reduced-motion.
  const [preloaderDone, setPreloaderDoneState] = useState(false);
  const [curtainPhase, setCurtainPhase] = useState<"idle" | "entering" | "leaving">("idle");
  const lenisRef = useRef<Lenis | null>(null);
  const pendingHrefRef = useRef<string | null>(null);

  const setPreloaderDone = useCallback((done: boolean) => {
    setPreloaderDoneState(done);
    if (done && typeof window !== "undefined") {
      try {
        window.sessionStorage.setItem("utopia27_preloader_seen", "1");
      } catch {
        // Ignore storage restrictions
      }
    }
  }, []);

  // Skip preloader if reduced motion or already seen in this session
  useEffect(() => {
    if (!hydrated) return;
    if (prefersReducedMotion) {
      setPreloaderDoneState(true);
      return;
    }
    try {
      if (window.sessionStorage.getItem("utopia27_preloader_seen") === "1") {
        setPreloaderDoneState(true);
      }
    } catch {
      // Proceed normally
    }
  }, [hydrated, prefersReducedMotion]);

  // Lenis smooth scroll ONLY on capable desktop devices
  useEffect(() => {
    if (!enableLenis) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enableLenis]);

  // Lift transition curtain once pathname completes updating
  useEffect(() => {
    if (curtainPhase === "entering") {
      const t = window.setTimeout(() => {
        setCurtainPhase("leaving");
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: true });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
        ScrollTrigger.refresh();
      }, 90);
      return () => window.clearTimeout(t);
    }

    if (curtainPhase === "leaving") {
      const duration = tier === "desktop" ? 460 : 240;
      const t = window.setTimeout(() => {
        setCurtainPhase("idle");
        pendingHrefRef.current = null;
      }, duration);
      return () => window.clearTimeout(t);
    }
  }, [pathname, curtainPhase, tier]);

  const navigateWithTransition = useCallback(
    (href: string) => {
      if (!href || href === pathname) return;

      // Hash or external links bypass route curtain
      if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        window.open(href, "_blank", "noopener,noreferrer");
        return;
      }

      if (prefersReducedMotion || tier === "reduced") {
        router.push(href);
        return;
      }

      pendingHrefRef.current = href;
      setCurtainPhase("entering");

      const coverDelay = tier === "desktop" ? 320 : 140;
      window.setTimeout(() => {
        router.push(href);
      }, coverDelay);
    },
    [pathname, prefersReducedMotion, router, tier]
  );

  return (
    <MotionConfig reducedMotion="user">
      <MotionContext.Provider
        value={{
          preloaderDone,
          setPreloaderDone,
          navigateWithTransition,
          isTransitioning: curtainPhase !== "idle",
        }}
      >
        {children}

        {/* Cinematic Route Curtain Overlay */}
        <AnimatePresence>
          {curtainPhase !== "idle" && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-[65] flex items-center justify-center bg-surface"
              initial={
                tier === "desktop"
                  ? { clipPath: "inset(100% 0% 0% 0%)" }
                  : { opacity: 0 }
              }
              animate={
                curtainPhase === "entering"
                  ? tier === "desktop"
                    ? { clipPath: "inset(0% 0% 0% 0%)" }
                    : { opacity: 1 }
                  : tier === "desktop"
                    ? { clipPath: "inset(0% 0% 100% 0%)" }
                    : { opacity: 0 }
              }
              exit={{ opacity: 0 }}
              transition={{
                duration: tier === "desktop" ? 0.36 : 0.2,
                ease: MOTION_TOKENS.easings.emphasized,
              }}
            >
              <div className="flex flex-col items-center gap-3">
                <div className="h-[2px] w-16 bg-accent" />
                <span className="font-display text-sm font-semibold uppercase tracking-[0.28em] text-ink">
                  {SITE_CONFIG.name}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </MotionContext.Provider>
    </MotionConfig>
  );
}
