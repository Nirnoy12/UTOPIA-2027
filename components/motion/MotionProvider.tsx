"use client";

import {
  createContext,
  ReactNode,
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
import { DreamMistTransition, MistPhase } from "@/components/motion/DreamMistTransition";
import { useSkin } from "@/components/skins/SkinProvider";
import {
  audioEngine,
  beatClock,
  useDeviceCapabilities,
} from "@/lib/motion";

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
});

export function useMotionSystem() {
  return useContext(MotionContext);
}

const SESSION_PRELOADER_KEY = "utopia27_press_seen";
const SESSION_SOUND_KEY = "utopia27_audio_optin";

export function PageTransitionStage({ children }: { children: ReactNode }) {
  const { mistPhase } = useMotionSystem();
  const { prefersReducedMotion, tier } = useDeviceCapabilities();
  const [stageStep, setStageStep] = useState<"idle" | "out" | "in-start" | "in-settle">("idle");

  useEffect(() => {
    if (prefersReducedMotion || tier === "reduced") {
      setStageStep("idle");
      return;
    }

    if (mistPhase === "entering") {
      setStageStep("out");
      return;
    }

    if (mistPhase === "leaving") {
      setStageStep("in-start");
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setStageStep("in-settle");
        });
      });
      return () => cancelAnimationFrame(raf);
    }

    setStageStep("idle");
  }, [mistPhase, prefersReducedMotion, tier]);

  // Keep zero transform/filter when idle so fixed & sticky canvases behave natively;
  // swipe gently right-to-left on navigation without abrupt blur shocks.
  const style: React.CSSProperties | undefined = (() => {
    if (stageStep === "idle") return undefined;
    if (stageStep === "out") {
      return {
        transform: "translate3d(-32px, 0, 0) scale(0.99)",
        filter: "blur(3px)",
        opacity: 0.45,
        transition:
          "transform 420ms cubic-bezier(0.32, 0, 0.67, 0.9), filter 420ms ease, opacity 380ms ease",
      };
    }
    if (stageStep === "in-start") {
      return {
        transform: "translate3d(38px, 0, 0) scale(1.01)",
        filter: "blur(4px)",
        opacity: 0.48,
        transition: "none",
      };
    }
    return {
      transform: "translate3d(0, 0, 0) scale(1)",
      filter: "blur(0px)",
      opacity: 1,
      transition:
        "transform 640ms cubic-bezier(0.22, 1, 0.36, 1), filter 580ms cubic-bezier(0.22, 1, 0.36, 1), opacity 520ms ease-out",
    };
  })();

  if (stageStep === "idle") {
    return <div>{children}</div>;
  }

  return (
    <div style={{ overflowX: "clip" }}>
      <div style={style}>{children}</div>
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
  const [targetRoute, setTargetRoute] = useState<string>("/");
  const [layers, setLayers] = useState<MotionLayersState>(DEFAULT_LAYERS);

  const lenisRef = useRef<Lenis | null>(null);
  const pushTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);
  const routeArrivedRef = useRef<string>(pathname);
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

  // Track browser Back/Forward cleanly
  useEffect(() => {
    const onPopState = () => {
      if (pushTimerRef.current) window.clearTimeout(pushTimerRef.current);
      if (safetyTimerRef.current) window.clearTimeout(safetyTimerRef.current);
      setMistPhase("idle");
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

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

  // When Next.js finishes switching pathname, trigger the mist disperse + rack-focus settle
  useEffect(() => {
    if (pathname === routeArrivedRef.current) return;
    routeArrivedRef.current = pathname;

    if (safetyTimerRef.current) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    ScrollTrigger.refresh();

    if (mistPhase === "entering") {
      setMistPhase("leaving");
    }
  }, [pathname, mistPhase]);

  // Clear leaving overlay once mist dispersal completes
  useEffect(() => {
    if (mistPhase !== "leaving") return;
    const clearMs = tier === "desktop" ? 680 : 420;
    const t = window.setTimeout(() => {
      setMistPhase("idle");
    }, clearMs);
    return () => window.clearTimeout(t);
  }, [mistPhase, tier]);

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
      if (safetyTimerRef.current) window.clearTimeout(safetyTimerRef.current);

      setTargetRoute(href);
      setMistPhase("entering");

      const coverDelay = tier === "desktop" ? 430 : 270;
      pushTimerRef.current = window.setTimeout(() => {
        router.push(href);
        // Safety fallback in case route swap doesn't change pathname string cleanly
        safetyTimerRef.current = window.setTimeout(() => {
          setMistPhase((prev) => (prev === "entering" ? "leaving" : prev));
        }, 700);
      }, coverDelay);
    },
    [pathname, prefersReducedMotion, router, tier]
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

        {/* Ethereal WebGL Domain-Warped Cloud Mist Dissolve Between Pages */}
        <DreamMistTransition phase={mistPhase} targetRoute={targetRoute} />
      </MotionContext.Provider>
    </MotionConfig>
  );
}
