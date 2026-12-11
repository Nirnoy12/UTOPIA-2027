"use client";

import {
  createContext,
  ReactNode,
  RefObject,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useSkin } from "@/components/skins/SkinProvider";
import {
  audioEngine,
  beatClock,
  useDeviceCapabilities,
} from "@/lib/motion";

export type MistPhase = "idle" | "entering" | "leaving";

gsap.registerPlugin(ScrollTrigger);

export interface MotionLayersState {
  grain: boolean;
  idle: boolean;
  parallax: boolean;
  customCursor: boolean;
  webgl: boolean;
}

const DEFAULT_LAYERS: MotionLayersState = {
  grain: true,
  idle: true,
  parallax: true,
  customCursor: true,
  webgl: true,
};

interface MotionContextValue {
  preloaderDone: boolean;
  setPreloaderDone: (done: boolean) => void;
  soundEnabled: boolean;
  enterWithSound: () => Promise<void>;
  enterWithoutSound: () => void;
  toggleSound: () => Promise<void>;
  navigateWithTransition: (href: string) => void;
  isTransitioning: boolean;
  mistPhase: MistPhase;
  layers: MotionLayersState;
  toggleLayer: (key: keyof MotionLayersState) => void;
  stageRef: RefObject<HTMLDivElement | null>;
}

const MotionContext = createContext<MotionContextValue>({
  preloaderDone: true,
  setPreloaderDone: () => {},
  soundEnabled: false,
  enterWithSound: async () => {},
  enterWithoutSound: () => {},
  toggleSound: async () => {},
  navigateWithTransition: () => {},
  isTransitioning: false,
  mistPhase: "idle",
  layers: DEFAULT_LAYERS,
  toggleLayer: () => {},
  stageRef: { current: null },
});

export function useMotionSystem() {
  return useContext(MotionContext);
}

const SESSION_PRELOADER_KEY = "utopia27_press_seen";
const SESSION_SOUND_KEY = "utopia27_audio_optin";

/**
 * Live-DOM 3D Spatial Fold / Peel Stage:
 * Animates the real HTML page container cleanly via GSAP with zero screenshot capture
 * and clears all transforms on settle so fixed/sticky descendants stay native.
 */
export function PageTransitionStage({ children }: { children: ReactNode }) {
  const { stageRef, mistPhase } = useMotionSystem();

  return (
    <div
      ref={stageRef}
      data-transition-phase={mistPhase}
      style={{
        willChange: mistPhase !== "idle" ? "transform, opacity, clip-path" : "auto",
      }}
    >
      {children}
    </div>
  );
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { skin } = useSkin();
  const {
    tier,
    enableLenis,
    prefersReducedMotion,
    isLowEnd,
    hydrated,
  } = useDeviceCapabilities();

  const [preloaderDone, setPreloaderDoneState] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [mistPhase, setMistPhase] = useState<MistPhase>("idle");
  const [layers, setLayers] = useState<MotionLayersState>(DEFAULT_LAYERS);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const pushTimerRef = useRef<number | null>(null);
  const clearTimerRef = useRef<number | null>(null);
  const enterRafRef = useRef<number | null>(null);
  const routeArrivedRef = useRef<string>(pathname);
  const transitionActiveRef = useRef<boolean>(false);
  const lastSoundBeatRef = useRef<number>(0);

  const setPreloaderDone = useCallback((done: boolean) => {
    setPreloaderDoneState(done);
    if (done && typeof window !== "undefined") {
      try {
        window.sessionStorage.setItem(SESSION_PRELOADER_KEY, "1");
      } catch {
        // Ignore private browsing storage failures
      }
    }
  }, []);

  // Configure & run BeatClock synced to active ThemeSkin tempo + capability tier
  useEffect(() => {
    beatClock.configure({
      bpm: skin.motion.beatClock.bpm,
      beatsPerCycle: skin.motion.beatClock.beatsPerCycle,
      accentBeats: skin.motion.beatClock.accentBeats,
      reducedMotion: prefersReducedMotion,
      lowEnd: isLowEnd,
    });

    if (!soundEnabled) return;

    const unsub = beatClock.subscribe((snap) => {
      if (!snap.paused && !snap.degraded && snap.beat !== lastSoundBeatRef.current) {
        lastSoundBeatRef.current = snap.beat;
        audioEngine.triggerBeatTick(snap.isSam, snap.isAccent);
      }
    });

    return () => unsub();
  }, [skin, prefersReducedMotion, isLowEnd, soundEnabled]);

  useEffect(() => {
    if (!hydrated) return;
    if (prefersReducedMotion) {
      setPreloaderDoneState(true);
      audioEngine.disable();
      setSoundEnabled(false);
      return;
    }
    try {
      if (window.sessionStorage.getItem(SESSION_PRELOADER_KEY) === "1") {
        setPreloaderDoneState(true);
      }
      if (window.sessionStorage.getItem(SESSION_SOUND_KEY) === "on") {
        setSoundEnabled(false);
      }
    } catch {
      // Ignore
    }
  }, [hydrated, prefersReducedMotion]);

  const enterWithSound = useCallback(async () => {
    if (!prefersReducedMotion) {
      const ok = await audioEngine.enable();
      setSoundEnabled(ok);
      try {
        window.sessionStorage.setItem(SESSION_SOUND_KEY, ok ? "on" : "off");
      } catch {
        // Ignore
      }
    }
  }, [prefersReducedMotion]);

  const enterWithoutSound = useCallback(() => {
    audioEngine.disable();
    setSoundEnabled(false);
    try {
      window.sessionStorage.setItem(SESSION_SOUND_KEY, "off");
    } catch {
      // Ignore
    }
  }, []);

  const toggleSound = useCallback(async () => {
    if (prefersReducedMotion) return;
    if (soundEnabled) {
      enterWithoutSound();
    } else {
      await enterWithSound();
    }
  }, [soundEnabled, prefersReducedMotion, enterWithSound, enterWithoutSound]);

  // Reflect layer debug flags to HTML data attributes
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-layer-grain", layers.grain ? "on" : "off");
    root.setAttribute("data-layer-idle", layers.idle ? "on" : "off");
    root.setAttribute("data-layer-parallax", layers.parallax ? "on" : "off");
  }, [layers]);

  const toggleLayer = useCallback((key: keyof MotionLayersState) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const finishTransition = useCallback(() => {
    if (clearTimerRef.current) window.clearTimeout(clearTimerRef.current);
    if (enterRafRef.current) cancelAnimationFrame(enterRafRef.current);
    transitionActiveRef.current = false;
    const stageEl = stageRef.current;
    const veilEl = veilRef.current;
    if (stageEl) {
      gsap.killTweensOf(stageEl);
      gsap.set(stageEl, { clearProps: "all" });
    }
    if (veilEl) {
      gsap.killTweensOf(veilEl);
      gsap.set(veilEl, { opacity: 0, clearProps: "transform" });
    }
    setMistPhase("idle");
  }, []);

  // Track browser Back/Forward cleanly
  useEffect(() => {
    const onPopState = () => {
      if (pushTimerRef.current) window.clearTimeout(pushTimerRef.current);
      finishTransition();
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [finishTransition]);

  // Lenis smooth scroll strictly on capable desktop devices
  useEffect(() => {
    if (!enableLenis) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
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

  // Reset scroll when Next.js switches pathname, then unfold live incoming Page B in 3D space
  useEffect(() => {
    if (pathname === routeArrivedRef.current) return;
    routeArrivedRef.current = pathname;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    ScrollTrigger.refresh();

    if (!transitionActiveRef.current) return;

    setMistPhase("leaving");
    const stageEl = stageRef.current;
    const veilEl = veilRef.current;

    if (!stageEl || prefersReducedMotion || tier === "reduced") {
      finishTransition();
      return;
    }

    enterRafRef.current = requestAnimationFrame(() => {
      gsap.killTweensOf(stageEl);

      if (veilEl) {
        gsap.killTweensOf(veilEl);
        gsap.fromTo(
          veilEl,
          { opacity: 0.1 },
          { duration: tier === "desktop" ? 0.36 : 0.24, ease: "power2.out", opacity: 0 }
        );
      }

      if (tier === "desktop") {
        gsap.fromTo(
          stageEl,
          {
            transformPerspective: 1550,
            transformOrigin: "right center",
            xPercent: 5.5,
            z: -80,
            rotateY: 4.5,
            scale: 0.965,
            opacity: 0.72,
            filter: "blur(2px)",
            clipPath: "inset(0 0 0 14% round 12px)",
          },
          {
            duration: 0.44,
            ease: "power4.out",
            xPercent: 0,
            z: 0,
            rotateY: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            clipPath: "inset(0 0% 0 0% round 0px)",
            clearProps: "all",
            onComplete: finishTransition,
          }
        );
      } else {
        gsap.fromTo(
          stageEl,
          {
            xPercent: 5.5,
            scale: 0.98,
            opacity: 0.75,
            clipPath: "inset(0 0 0 10%)",
          },
          {
            duration: 0.3,
            ease: "power3.out",
            xPercent: 0,
            scale: 1,
            opacity: 1,
            clipPath: "inset(0 0% 0 0%)",
            clearProps: "all",
            onComplete: finishTransition,
          }
        );
      }
    });

    return () => {
      if (enterRafRef.current) cancelAnimationFrame(enterRafRef.current);
    };
  }, [pathname, prefersReducedMotion, tier, finishTransition]);

  const navigateWithTransition = useCallback(
    (href: string) => {
      if (!href) return;
      const cleanPath = href.split("#")[0].split("?")[0] || "/";
      if (cleanPath === pathname && !href.includes("?")) return;

      if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        window.open(href, "_blank", "noopener,noreferrer");
        return;
      }

      if (prefersReducedMotion || tier === "reduced") {
        router.push(href);
        return;
      }

      if (pushTimerRef.current) window.clearTimeout(pushTimerRef.current);
      if (clearTimerRef.current) window.clearTimeout(clearTimerRef.current);
      if (enterRafRef.current) cancelAnimationFrame(enterRafRef.current);

      router.prefetch(href);
      transitionActiveRef.current = true;
      setMistPhase("entering");

      const stageEl = stageRef.current;
      const veilEl = veilRef.current;
      const isDesktop = tier === "desktop";
      const outMs = isDesktop ? 190 : 145;

      if (veilEl) {
        gsap.killTweensOf(veilEl);
        gsap.to(veilEl, {
          duration: outMs / 1000,
          ease: "power2.in",
          opacity: 0.1,
        });
      }

      if (stageEl) {
        gsap.killTweensOf(stageEl);
        if (isDesktop) {
          gsap.to(stageEl, {
            duration: outMs / 1000,
            ease: "power3.in",
            transformPerspective: 1550,
            transformOrigin: "left center",
            xPercent: -4.8,
            z: -80,
            rotateY: -4.5,
            scale: 0.965,
            opacity: 0.65,
            filter: "blur(2px)",
            clipPath: "inset(0 10% 0 0 round 12px)",
          });
        } else {
          gsap.to(stageEl, {
            duration: outMs / 1000,
            ease: "power2.in",
            xPercent: -4.5,
            scale: 0.98,
            opacity: 0.7,
          });
        }
      }

      pushTimerRef.current = window.setTimeout(() => {
        router.push(href);
      }, outMs - 20);

      clearTimerRef.current = window.setTimeout(() => {
        finishTransition();
      }, 1750);
    },
    [pathname, prefersReducedMotion, router, tier, finishTransition]
  );

  // Intercept any internal <Link> / <a> clicks that don't already call TransitionLink
  useEffect(() => {
    const onDocumentClick = (e: globalThis.MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        e.button !== 0
      ) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("http") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:")
      ) {
        return;
      }

      const cleanTarget = rawHref.split("#")[0].split("?")[0] || "/";
      if (cleanTarget === pathname) return;

      e.preventDefault();
      navigateWithTransition(rawHref);
    };

    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, [pathname, navigateWithTransition]);

  const contextValue = useMemo(
    () => ({
      preloaderDone,
      setPreloaderDone,
      soundEnabled,
      enterWithSound,
      enterWithoutSound,
      toggleSound,
      navigateWithTransition,
      isTransitioning: mistPhase !== "idle",
      mistPhase,
      layers,
      toggleLayer,
      stageRef,
    }),
    [
      preloaderDone,
      setPreloaderDone,
      soundEnabled,
      enterWithSound,
      enterWithoutSound,
      toggleSound,
      navigateWithTransition,
      mistPhase,
      layers,
      toggleLayer,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <MotionContext.Provider value={contextValue}>
        {children}
        {/* Subtle dark depth veil (zero bright flash) accentuating the 3D fold edge */}
        <div
          ref={veilRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[55] bg-[#0a0c12] opacity-0"
        />
      </MotionContext.Provider>
    </MotionConfig>
  );
}
