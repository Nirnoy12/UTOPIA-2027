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
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Logo } from "@/components/brand/Logo";
import { useSkin } from "@/components/skins/SkinProvider";
import { SITE_CONFIG } from "@/data/site";
import {
  audioEngine,
  beatClock,
  MOTION_TOKENS,
  sceneTransition,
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
  layers: DEFAULT_LAYERS,
  toggleLayer: () => {},
});

export function useMotionSystem() {
  return useContext(MotionContext);
}

const SESSION_PRELOADER_KEY = "utopia27_press_seen";
const SESSION_SOUND_KEY = "utopia27_audio_optin";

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
  const [curtainPhase, setCurtainPhase] = useState<"idle" | "entering" | "leaving">("idle");
  const [navDirection, setNavDirection] = useState<"forward" | "back">("forward");
  const [targetRoute, setTargetRoute] = useState<string>("/");
  const [layers, setLayers] = useState<MotionLayersState>(DEFAULT_LAYERS);

  const lenisRef = useRef<Lenis | null>(null);
  const transitionTimerRef = useRef<number | null>(null);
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
  // NOTE: Audio ticks subscribe without calling React setState on rAF frames (zero root re-renders)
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
        // Only mark visual UI hint; Web Audio remains suspended until user interaction on button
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

  // Track browser Back/Forward for direction-aware transitions & clean scroll restoration
  useEffect(() => {
    const onPopState = () => {
      setNavDirection("back");
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
      setCurtainPhase("idle");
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
      }, 85);
      return () => window.clearTimeout(t);
    }

    if (curtainPhase === "leaving") {
      const duration = tier === "desktop" ? 360 : 200;
      const t = window.setTimeout(() => {
        setCurtainPhase("idle");
      }, duration);
      return () => window.clearTimeout(t);
    }
  }, [pathname, curtainPhase, tier]);

  const navigateWithTransition = useCallback(
    (href: string) => {
      if (!href || href === pathname) return;

      if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        window.open(href, "_blank", "noopener,noreferrer");
        return;
      }

      if (prefersReducedMotion || tier === "reduced") {
        router.push(href);
        return;
      }

      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }

      setNavDirection("forward");
      setTargetRoute(href);
      setCurtainPhase("entering");
      const coverDelay = tier === "desktop" ? 230 : 120;
      transitionTimerRef.current = window.setTimeout(() => {
        router.push(href);
      }, coverDelay);
    },
    [pathname, prefersReducedMotion, router, tier]
  );

  const Divider = skin.motifs.Divider;
  const clipPreset = (() => {
    if (targetRoute.startsWith("/gallery")) {
      return {
        initial: { clipPath: "circle(0% at 50% 50%)", opacity: 0.9 },
        enter: { clipPath: "circle(110% at 50% 50%)", opacity: 1 },
        leave: { clipPath: "circle(0% at 50% 50%)", opacity: 0 },
      };
    }
    if (targetRoute.startsWith("/events")) {
      return {
        initial: { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
        enter: { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" },
        leave: { clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" },
      };
    }
    if (targetRoute.startsWith("/sponsors")) {
      return {
        initial: { clipPath: "inset(48% 0 48% 0)" },
        enter: { clipPath: "inset(0% 0 0% 0)" },
        leave: { clipPath: "inset(48% 0 48% 0)" },
      };
    }
    return sceneTransition(skin, navDirection);
  })();

  const contextValue = useMemo(
    () => ({
      preloaderDone,
      setPreloaderDone,
      soundEnabled,
      enterWithSound,
      enterWithoutSound,
      toggleSound,
      navigateWithTransition,
      isTransitioning: curtainPhase !== "idle",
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
      curtainPhase,
      layers,
      toggleLayer,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <MotionContext.Provider value={contextValue}>
        {children}

        {/* Skin-Aware Interruptible Broadsheet Transition Curtain (<= 640ms total) */}
        <AnimatePresence>
          {curtainPhase !== "idle" && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-[70] flex flex-col justify-between bg-[#07090f] text-[#fcf6ea]"
              initial={tier === "desktop" ? clipPreset.initial : { opacity: 0 }}
              animate={
                curtainPhase === "entering"
                  ? tier === "desktop"
                    ? clipPreset.enter
                    : { opacity: 1 }
                  : tier === "desktop"
                    ? clipPreset.leave
                    : { opacity: 0 }
              }
              exit={{ opacity: 0 }}
              transition={{
                duration: tier === "desktop" ? 0.28 : 0.18,
                ease: skin.motion.easings.whip || MOTION_TOKENS.easings.emphasized,
              }}
            >
              <Divider className="text-highlight/60" />
              <div className="flex flex-col items-center gap-3">
                <Logo variant="monogram" surface="ink" />
                <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#fcf6ea]/70">
                  {targetRoute === "/" ? "COURTYARD" : targetRoute.replace("/", "").toUpperCase()} · {SITE_CONFIG.name}
                </span>
              </div>
              <Divider className="text-highlight/60" />
            </motion.div>
          )}
        </AnimatePresence>
      </MotionContext.Provider>
    </MotionConfig>
  );
}
