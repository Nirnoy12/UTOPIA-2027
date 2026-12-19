"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion, MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Activity, Pause, Play, SlidersHorizontal, X } from "lucide-react";
import {
  audioEngine,
  beatClock,
  MOTION_TOKENS,
  NAMED_EASINGS,
  useBeatClock,
  useDeviceCapabilities,
  useDeviceTier,
} from "@/lib/motion";
import { applySkinToDocument, getSkinById, type ThemeSkinId } from "@/lib/theme";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

// ============================================================================
// 1. SKIN CONTEXT
// ============================================================================

const SkinContext = createContext({ skin: getSkinById() });

export function useSkin() {
  return useContext(SkinContext);
}

export function SkinProvider({ children, skinId }: { children: ReactNode; skinId: ThemeSkinId }) {
  const value = useMemo(() => ({ skin: getSkinById(skinId) }), [skinId]);

  useEffect(() => {
    applySkinToDocument(value.skin);
  }, [value]);

  return <SkinContext.Provider value={value}>{children}</SkinContext.Provider>;
}

// ============================================================================
// 2. MOTION PROVIDER & PAGE TRANSITION
// ============================================================================

export type MistPhase = "idle" | "entering" | "leaving";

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
  const pathname = usePathname();
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();

  if (!isDesktopPointer || prefersReducedMotion) return <>{children}</>;

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0.78 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { skin } = useSkin();
  const { enableLenis, isDesktopPointer, prefersReducedMotion, isLowEnd, hydrated } =
    useDeviceCapabilities();

  const [preloaderDone, setPreloaderDoneState] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [layers, setLayers] = useState<MotionLayersState>(DEFAULT_LAYERS);

  const lenisRef = useRef<Lenis | null>(null);
  const routeArrivedRef = useRef<string>(pathname);
  const lastSoundBeatRef = useRef<number>(0);

  const setPreloaderDone = useCallback((done: boolean) => {
    setPreloaderDoneState(done);
    if (done && typeof window !== "undefined") {
      try {
        window.sessionStorage.setItem(SESSION_PRELOADER_KEY, "1");
      } catch {
        // Ignore storage restrictions
      }
    }
  }, []);

  useEffect(() => {
    beatClock.configure({
      bpm: skin.motion.beatClock.bpm,
      beatsPerCycle: skin.motion.beatClock.beatsPerCycle,
      accentBeats: skin.motion.beatClock.accentBeats,
      reducedMotion: prefersReducedMotion || !isDesktopPointer,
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
  }, [skin, prefersReducedMotion, isDesktopPointer, isLowEnd, soundEnabled]);

  useEffect(() => {
    if (!hydrated) return;
    if (prefersReducedMotion) {
      audioEngine.disable();
      setSoundEnabled(false);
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

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-layer-grain", layers.grain ? "on" : "off");
    root.setAttribute("data-layer-idle", layers.idle ? "on" : "off");
    root.setAttribute("data-layer-parallax", layers.parallax ? "on" : "off");
  }, [layers]);

  const toggleLayer = useCallback((key: keyof MotionLayersState) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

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

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enableLenis]);

  useEffect(() => {
    if (pathname === routeArrivedRef.current) return;
    routeArrivedRef.current = pathname;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    ScrollTrigger.refresh();
  }, [pathname]);

  const navigateWithTransition = useCallback(
    (href: string) => {
      if (!href) return;
      const cleanPath = href.split("#")[0].split("?")[0] || "/";
      if (cleanPath === pathname && !href.includes("?")) return;
      if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        window.open(href, "_blank", "noopener,noreferrer");
        return;
      }
      router.push(href);
    },
    [pathname, router]
  );

  const contextValue = useMemo(
    () => ({
      preloaderDone,
      setPreloaderDone,
      soundEnabled,
      enterWithSound,
      enterWithoutSound,
      toggleSound,
      navigateWithTransition,
      isTransitioning: false,
      mistPhase: "idle" as MistPhase,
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
      layers,
      toggleLayer,
    ]
  );

  return (
    <MotionConfig reducedMotion={prefersReducedMotion || !isDesktopPointer ? "always" : "user"}>
      <MotionContext.Provider value={contextValue}>{children}</MotionContext.Provider>
    </MotionConfig>
  );
}

// ============================================================================
// 3. CUSTOM CURSOR & CANVAS RULER
// ============================================================================

type CursorKind = "default" | "link" | "view" | "drag" | "magnetic" | "hidden";
const NATIVE_CURSOR_SELECTOR =
  "input, textarea, select, video[controls], iframe, [contenteditable='true'], [data-cursor='hide']";

function resolveCursorKind(target: Element | null): CursorKind {
  if (!target) return "default";
  if (target.closest(NATIVE_CURSOR_SELECTOR)) return "hidden";
  const customEl = target.closest<HTMLElement>("[data-cursor]");
  if (customEl) {
    const mode = customEl.dataset.cursor;
    if (mode === "hide" || mode === "hidden") return "hidden";
    if (mode === "view" || mode === "drag" || mode === "magnetic" || mode === "default") return mode;
    return "link";
  }
  if (target.closest("a, button, [role='button'], summary")) return "link";
  return "default";
}

export function CustomCursor() {
  const pathname = usePathname();
  const { enableCursor } = useDeviceTier();
  const { layers } = useMotionSystem();

  const rootRef = useRef<HTMLDivElement>(null);
  const kindRef = useRef<CursorKind>("default");
  const visibleRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number }>({ x: -100, y: -100 });

  const [kind, setKind] = useState<CursorKind>("default");
  const [visible, setVisible] = useState(false);

  const activeCursor = enableCursor && layers.customCursor;

  useEffect(() => {
    if (!activeCursor) {
      document.documentElement.classList.remove("has-custom-cursor");
      visibleRef.current = false;
      setVisible(false);
      return;
    }

    const root = rootRef.current;
    if (!root) return;

    const xTo = gsap.quickTo(root, "x", { duration: 0.055, ease: "power3.out" });
    const yTo = gsap.quickTo(root, "y", { duration: 0.055, ease: "power3.out" });

    const setNextKind = (next: CursorKind) => {
      if (kindRef.current !== next) {
        kindRef.current = next;
        setKind(next);
      }
    };

    const setNextVisible = (next: boolean) => {
      if (visibleRef.current !== next) {
        visibleRef.current = next;
        setVisible(next);
      }
    };

    const updateKindAtTarget = (rawTarget: EventTarget | Element | null) => {
      const target = rawTarget instanceof Element ? rawTarget : null;
      const nextKind = resolveCursorKind(target);
      setNextKind(nextKind);
      if (nextKind === "hidden") {
        document.documentElement.classList.remove("has-custom-cursor");
      } else if (visibleRef.current) {
        document.documentElement.classList.add("has-custom-cursor");
      }
    };

    const hideCursor = () => {
      document.documentElement.classList.remove("has-custom-cursor");
      setNextVisible(false);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        document.documentElement.classList.remove("has-custom-cursor");
        hideCursor();
        return;
      }

      const wasHidden = !visibleRef.current;
      lastPosRef.current = { x: e.clientX, y: e.clientY };

      if (wasHidden) {
        gsap.set(root, { x: e.clientX, y: e.clientY });
        setNextVisible(true);
      }

      xTo(e.clientX);
      yTo(e.clientY);
      updateKindAtTarget(e.target);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        document.documentElement.classList.remove("has-custom-cursor");
        hideCursor();
      }
    };

    const onScroll = () => {
      if (!visibleRef.current) return;
      const { x, y } = lastPosRef.current;
      if (x < 0 || y < 0) return;
      updateKindAtTarget(document.elementFromPoint(x, y));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("blur", hideCursor);
    document.documentElement.addEventListener("mouseleave", hideCursor);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", hideCursor);
      document.documentElement.removeEventListener("mouseleave", hideCursor);
      document.documentElement.classList.remove("has-custom-cursor");
      gsap.killTweensOf(root);
    };
  }, [activeCursor]);

  useEffect(() => {
    if (!activeCursor || !visibleRef.current) return;
    const { x, y } = lastPosRef.current;
    if (x < 0 || y < 0) return;

    const raf = window.requestAnimationFrame(() => {
      const next = resolveCursorKind(document.elementFromPoint(x, y));
      if (kindRef.current !== next) {
        kindRef.current = next;
        setKind(next);
      }
    });

    return () => window.cancelAnimationFrame(raf);
  }, [pathname, activeCursor]);

  if (!activeCursor) return null;

  const isPill = kind === "view" || kind === "drag";
  const label = kind === "view" ? "VIEW" : kind === "drag" ? "DRAG" : "";

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[999] will-change-transform"
    >
      <div
        className={cn(
          "transition-opacity duration-instant",
          isPill ? "translate-x-3 translate-y-3" : "-translate-x-1/2 -translate-y-1/2",
          visible && kind !== "hidden" ? "opacity-100" : "opacity-0"
        )}
      >
        {isPill ? (
          <div className="flex items-center justify-center rounded-pill border-2 border-[#18110f] bg-[#f5b841] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-[#18110f] shadow-[0_6px_18px_rgba(0,0,0,0.35)]">
            {label}
          </div>
        ) : (
          <div
            className={cn(
              "relative flex items-center justify-center rounded-full transition-all duration-fast ease-enter",
              kind === "link" || kind === "magnetic"
                ? "h-8 w-8 border-2 border-[#f5b841] bg-[#f5b841]/20 shadow-[0_0_0_1.5px_rgba(24,17,15,0.88),0_4px_12px_rgba(0,0,0,0.3)]"
                : "h-5 w-5 border-2 border-[#fcf6ea] bg-[#18110f]/25 shadow-[0_0_0_1.5px_rgba(24,17,15,0.9),0_3px_10px_rgba(0,0,0,0.28)]"
            )}
          >
            <span
              className={cn(
                "rounded-full shadow-[0_0_0_1px_rgba(24,17,15,0.85)]",
                kind === "link" || kind === "magnetic"
                  ? "h-1.5 w-1.5 bg-[#f5b841]"
                  : "h-1.5 w-1.5 bg-[#d9381e]"
              )}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export function CanvasRuler() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDesktopPointer, prefersReducedMotion, isLowEnd } = useDeviceCapabilities();

  useEffect(() => {
    if (!isDesktopPointer || prefersReducedMotion || isLowEnd) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let pointerY = -999;
    let targetPointerY = -999;
    let scrollProgress = 0;
    let targetScrollProgress = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = 28;
      const height = Math.max(window.innerHeight - 140, 200);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const updateScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      targetScrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetPointerY = e.clientY - 70;
    };

    const onPointerLeave = () => {
      targetPointerY = -999;
    };

    resize();
    updateScroll();

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    const draw = () => {
      const w = canvas.clientWidth || 28;
      const h = canvas.clientHeight || 500;
      scrollProgress += (targetScrollProgress - scrollProgress) * 0.14;
      pointerY += (targetPointerY - pointerY) * 0.18;

      ctx.clearRect(0, 0, w, h);

      const accentColor =
        getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim() ||
        "hsl(8, 80%, 45%)";
      const tickCount = Math.floor(h / 10);
      const scrollMarkerY = scrollProgress * h;

      for (let i = 0; i <= tickCount; i++) {
        const y = (i / Math.max(tickCount, 1)) * h;
        const isMajor = i % 5 === 0;
        const distPointer = pointerY > -200 ? Math.abs(y - pointerY) : 999;
        const distScroll = Math.abs(y - scrollMarkerY);

        const pointerInfluence = distPointer < 72 ? Math.cos((distPointer / 72) * (Math.PI / 2)) : 0;
        const scrollInfluence = distScroll < 36 ? Math.cos((distScroll / 36) * (Math.PI / 2)) : 0;

        const swell = Math.max(pointerInfluence, scrollInfluence * 0.9);
        const tickLen = (isMajor ? 9 : 4) + swell * 13;

        ctx.beginPath();
        ctx.moveTo(w, y);
        ctx.lineTo(w - tickLen, y);
        if (scrollInfluence > 0.55) {
          ctx.strokeStyle = accentColor;
          ctx.lineWidth = 1.6;
        } else if (pointerInfluence > 0.2) {
          ctx.strokeStyle = `rgba(247, 241, 227, ${0.4 + pointerInfluence * 0.55})`;
          ctx.lineWidth = 1.25;
        } else {
          ctx.strokeStyle = isMajor ? "rgba(155, 148, 138, 0.48)" : "rgba(155, 148, 138, 0.22)";
          ctx.lineWidth = 1;
        }
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(3, scrollMarkerY, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = accentColor;
      ctx.fill();

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [isDesktopPointer, prefersReducedMotion, isLowEnd]);

  if (!isDesktopPointer || prefersReducedMotion || isLowEnd) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed right-2 top-[70px] z-[55] hidden select-none lg:block">
      <canvas ref={canvasRef} />
    </div>
  );
}

// ============================================================================
// 4. SCROLL REVEAL, ROUTE INTRO, THEME RUNTIME & DEBUG HUD
// ============================================================================

export function ScrollReveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { isDesktopPointer, prefersReducedMotion } = useDeviceTier();

  useEffect(() => {
    const el = ref.current;
    if (!el || !isDesktopPointer || prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add(MOTION_TOKENS.breakpoints.desktopQuery, () => {
      const tween = gsap.from(el, {
        y: MOTION_TOKENS.distances.revealDesktopY,
        opacity: 0,
        duration: MOTION_TOKENS.durations.base,
        delay,
        ease: MOTION_TOKENS.easings.gsapEnter,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: el, start: "top 86%", once: true },
      });
      return () => tween.kill();
    });

    return () => mm.revert();
  }, [delay, isDesktopPointer, prefersReducedMotion]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}

export type RouteIntroVariant =
  | "horizon-split"
  | "deck-fan"
  | "iris-portal"
  | "orbital-dial"
  | "focus-pull"
  | "press-stamp"
  | "horizon-line"
  | "diagonal-slash"
  | "prism-glitch";

export function RouteIntro(props: { variant: RouteIntroVariant; chapterCode: string; label: string; className?: string }) {
  void props;
  return null;
}

export function ThemeRuntime() {
  const searchParams = useSearchParams();
  useEffect(() => {
    if (searchParams.get("grayscale") === "1") {
      document.documentElement.setAttribute("data-grayscale", "true");
    } else {
      document.documentElement.removeAttribute("data-grayscale");
    }
  }, [searchParams]);
  return null;
}

const LAYER_LABELS: Array<{ key: keyof MotionLayersState; label: string }> = [
  { key: "grain", label: "Paper Grain" },
  { key: "idle", label: "Idle Ambient" },
  { key: "parallax", label: "3-Layer Depth" },
  { key: "customCursor", label: "Custom Cursor" },
  { key: "webgl", label: "Hero WebGL" },
];

export function MotionDebugHUD() {
  const searchParams = useSearchParams();
  const debugQuery = searchParams.get("motion") === "debug";
  const allowed =
    process.env.NODE_ENV !== "production" ||
    process.env.NEXT_PUBLIC_VERCEL_ENV === "preview";

  const { skin } = useSkin();
  const { layers, toggleLayer, soundEnabled, toggleSound } = useMotionSystem();
  const beatSnapshot = useBeatClock(debugQuery ? "beat" : "accent");

  const [openCurves, setOpenCurves] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [timeScale, setTimeScale] = useState(1);
  const [paused, setPaused] = useState(false);
  const [scrubProgress, setScrubProgress] = useState(0);
  const [fps, setFps] = useState(60);
  const [longTasks, setLongTasks] = useState(0);

  useEffect(() => {
    if (!allowed || !debugQuery) return;
    let rafId = 0;
    let frames = 0;
    let lastSample = performance.now();

    const loop = (now: number) => {
      frames++;
      if (now - lastSample >= 500) {
        setFps(Math.round((frames * 1000) / Math.max(1, now - lastSample)));
        frames = 0;
        lastSample = now;
      }
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    let observer: PerformanceObserver | null = null;
    if (typeof PerformanceObserver !== "undefined") {
      try {
        observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          if (entries.length > 0) setLongTasks((prev) => prev + entries.length);
        });
        observer.observe({ entryTypes: ["longtask"] });
      } catch {
        // Unsupported
      }
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [allowed, debugQuery]);

  if (!allowed || !debugQuery) return null;

  const handleTimeScale = (val: number) => {
    setTimeScale(val);
    beatClock.setTimeScale(val);
  };

  const handleTogglePause = () => {
    const next = !paused;
    setPaused(next);
    beatClock.setPaused(next);
    if (next) gsap.globalTimeline.pause();
    else gsap.globalTimeline.resume();
  };

  const handleScrub = (progress: number) => {
    setScrubProgress(progress);
    const dur = Math.max(2, gsap.globalTimeline.totalDuration() || 4);
    gsap.globalTimeline.pause();
    gsap.globalTimeline.totalTime(progress * Math.min(dur, 12));
    setPaused(true);
    beatClock.setPaused(true);
  };

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        className="fixed bottom-4 left-4 z-[85] inline-flex items-center gap-2 rounded-pill border border-ink bg-surface-elevated px-3 py-1.5 font-mono text-[11px] font-semibold text-ink shadow-[2px_2px_0_var(--color-text)]"
      >
        <Activity className="h-3.5 w-3.5 text-accent" />
        MOTION HUD • {fps} FPS • B{String(beatSnapshot.beat).padStart(2, "0")}
      </button>
    );
  }

  return (
    <aside
      aria-label="Motion Director Debug HUD"
      className="fixed bottom-3 left-3 z-[85] w-[min(20.5rem,calc(100vw-1.5rem))] rounded-lg border border-ink bg-surface-elevated p-3 text-xs text-ink shadow-elev-4"
    >
      <div className="flex items-center justify-between border-b border-border pb-2">
        <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider">
          <SlidersHorizontal className="h-3.5 w-3.5 text-accent" />
          Motion HUD ({skin.shortLabel})
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className={`rounded-sm px-1.5 py-0.5 font-mono text-[10px] font-bold ${
              fps >= 55 ? "bg-status-success/15 text-status-success" : "bg-status-warning/20 text-ink"
            }`}
          >
            {fps} FPS
          </span>
          <span className="rounded-sm border border-border px-1.5 py-0.5 font-mono text-[10px]">
            LT:{longTasks}
          </span>
          <button
            type="button"
            onClick={() => setMinimized(true)}
            aria-label="Minimize Motion HUD"
            className="rounded-sm p-1 text-ink-muted hover:text-ink"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-2.5 space-y-1">
        <div className="flex items-center justify-between font-mono text-[10px] text-ink-muted">
          <span>TAAL CLOCK • {beatSnapshot.bpm} BPM</span>
          <span>
            {beatSnapshot.isSam ? "SAM (01)" : `BEAT ${String(beatSnapshot.beat).padStart(2, "0")}/16`}
          </span>
        </div>
        <div className="grid gap-0.5" style={{ gridTemplateColumns: "repeat(16, minmax(0, 1fr))" }}>
          {Array.from({ length: 16 }, (_, idx) => {
            const num = idx + 1;
            const active = beatSnapshot.beat === num;
            const accentBeat = num % 4 === 1;
            return (
              <span
                key={num}
                className={`h-2.5 rounded-[2px] border transition-colors ${
                  active
                    ? num === 1
                      ? "border-ink bg-accent"
                      : "border-ink bg-highlight"
                    : accentBeat
                      ? "border-border-strong bg-surface"
                      : "border-border bg-bg"
                }`}
              />
            );
          })}
        </div>
      </div>

      <div className="mt-3 space-y-2 border-t border-border pt-2.5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleTogglePause}
            className="inline-flex items-center gap-1 rounded-sm border border-ink bg-surface px-2 py-1 font-mono text-[10px] font-semibold"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            {paused ? "Resume" : "Pause"}
          </button>
          <button
            type="button"
            onClick={() => void toggleSound()}
            className="rounded-sm border border-border-strong px-2 py-1 font-mono text-[10px]"
          >
            Sound: {soundEnabled ? "ON" : "OFF"}
          </button>
          <button
            type="button"
            onClick={() => setOpenCurves((v) => !v)}
            className="rounded-sm border border-ink bg-highlight px-2 py-1 font-mono text-[10px] font-semibold text-highlight-ink"
          >
            {openCurves ? "Hide Curves" : "Easing Curves"}
          </button>
        </div>

        <label className="block space-y-1 font-mono text-[10px]">
          <div className="flex justify-between">
            <span>TIME SCALE</span>
            <span>{timeScale.toFixed(2)}x</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="2"
            step="0.05"
            value={timeScale}
            onChange={(e) => handleTimeScale(parseFloat(e.target.value))}
            className="w-full accent-accent"
          />
        </label>

        <label className="block space-y-1 font-mono text-[10px]">
          <div className="flex justify-between">
            <span>TIMELINE SCRUB</span>
            <span>{Math.round(scrubProgress * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={scrubProgress}
            onChange={(e) => handleScrub(parseFloat(e.target.value))}
            className="w-full accent-accent"
          />
        </label>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-1 border-t border-border pt-2 font-mono text-[10px]">
        {LAYER_LABELS.map((item) => (
          <label key={item.key} className="flex cursor-pointer items-center gap-1.5">
            <input
              type="checkbox"
              checked={layers[item.key]}
              onChange={() => toggleLayer(item.key)}
              className="accent-accent"
            />
            <span>{item.label}</span>
          </label>
        ))}
      </div>

      {openCurves && (
        <div className="mt-2.5 space-y-1.5 rounded-md border border-border bg-bg p-2">
          <p className="font-mono text-[10px] font-bold uppercase text-accent">
            Skin Cubic-Bezier Curves
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {(["press", "whip", "inkSpread"] as const).map((key) => {
              const pts =
                key === "press"
                  ? skin.motion.easings.press
                  : key === "whip"
                    ? skin.motion.easings.whip
                    : NAMED_EASINGS.inkSpread.bezier;
              const x1 = pts[0] * 44 + 4;
              const y1 = (1 - pts[1]) * 44 + 4;
              const x2 = pts[2] * 44 + 4;
              const y2 = (1 - pts[3]) * 44 + 4;
              return (
                <div key={key} className="rounded-sm border border-border p-1 text-center">
                  <svg viewBox="0 0 52 52" className="mx-auto h-11 w-11">
                    <rect x="4" y="4" width="44" height="44" fill="none" stroke="var(--color-border)" strokeWidth="0.7" />
                    <path d={`M 4 48 C ${x1} ${y1}, ${x2} ${y2}, 48 4`} fill="none" stroke="var(--color-accent)" strokeWidth="2" />
                    <circle cx={x1} cy={y1} r="2" fill="var(--color-text)" />
                    <circle cx={x2} cy={y2} r="2" fill="var(--color-highlight)" />
                  </svg>
                  <p className="font-mono text-[9px] font-semibold">{key}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </aside>
  );
}
