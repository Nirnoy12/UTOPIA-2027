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
import {
  ShatterPageTransition,
  ShatterTransitionRequest,
} from "@/components/motion/ShatterPageTransition";
import { useSkin } from "@/components/skins/SkinProvider";
import {
  audioEngine,
  beatClock,
  useDeviceCapabilities,
} from "@/lib/motion";
import { captureViewportCanvas } from "@/lib/motion/captureViewport";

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
  return <>{children}</>;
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
  const [shatterRequest, setShatterRequest] = useState<ShatterTransitionRequest>({
    id: 0,
    fromCanvas: null,
    toCanvas: null,
    active: false,
  });
  const [layers, setLayers] = useState<MotionLayersState>(DEFAULT_LAYERS);

  const lenisRef = useRef<Lenis | null>(null);
  const pushTimerRef = useRef<number | null>(null);
  const clearTimerRef = useRef<number | null>(null);
  const routeArrivedRef = useRef<string>(pathname);
  const shatterActiveRef = useRef<boolean>(false);
  const navSessionRef = useRef<number>(0);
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

  const completeShatter = useCallback(() => {
    if (clearTimerRef.current) window.clearTimeout(clearTimerRef.current);
    shatterActiveRef.current = false;
    setMistPhase("idle");
    setShatterRequest((prev) => ({ ...prev, active: false }));
  }, []);

  // Track browser Back/Forward cleanly
  useEffect(() => {
    const onPopState = () => {
      if (pushTimerRef.current) window.clearTimeout(pushTimerRef.current);
      if (clearTimerRef.current) window.clearTimeout(clearTimerRef.current);
      completeShatter();
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [completeShatter]);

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

  // Set the destination scroll position before capturing the incoming page.
  useEffect(() => {
    if (pathname === routeArrivedRef.current) return;
    routeArrivedRef.current = pathname;

    const hashTarget = document.getElementById(window.location.hash.slice(1));
    if (lenisRef.current) {
      lenisRef.current.scrollTo(hashTarget ?? 0, { immediate: true });
    } else if (hashTarget) {
      hashTarget.scrollIntoView({ block: "start", behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    ScrollTrigger.refresh();

    if (!shatterActiveRef.current) return;
    let cancelled = false;
    setMistPhase("leaving");

    const timer = window.setTimeout(() => {
      requestAnimationFrame(() => {
        void captureViewportCanvas().then((inCanvas) => {
          if (cancelled || !shatterActiveRef.current) return;
          setShatterRequest((prev) => ({
            ...prev,
            toCanvas: inCanvas,
          }));
        });
      });
    }, 90);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [pathname]);

  const navigateWithTransition = useCallback(
    async (href: string) => {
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

      const session = ++navSessionRef.current;
      setMistPhase("entering");

      // 1. Capture live viewport bitmap of current Page A before navigating
      const outCanvas = await captureViewportCanvas();
      if (navSessionRef.current !== session) return;

      shatterActiveRef.current = true;
      setShatterRequest((prev) => ({
        id: prev.id + 1,
        fromCanvas: outCanvas,
        toCanvas: null,
        active: true,
      }));

      // 2. Navigate silently beneath WebGL shatter overlay after frame mounts
      pushTimerRef.current = window.setTimeout(() => {
        router.push(href);
      }, 18);

      // 3. Hard safety cleanup guard
      clearTimerRef.current = window.setTimeout(() => {
        completeShatter();
      }, 3200);
    },
    [pathname, prefersReducedMotion, router, tier, completeShatter]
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
        <ShatterPageTransition
          request={shatterRequest}
          onComplete={completeShatter}
        />
      </MotionContext.Provider>
    </MotionConfig>
  );
}
