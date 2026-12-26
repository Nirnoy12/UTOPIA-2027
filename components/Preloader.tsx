"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Sparkles } from "lucide-react";
import { useMotionSystem } from "@/components/MotionSystem";
import { triggerSiteMusicStart } from "@/components/SoundController";
import { BRAND_ASSETS, SITE_CONFIG } from "@/data/site";
import { useDeviceCapabilities } from "@/lib/motion";

// Exact peak timestamp of the golden flash burst in `/videos/preloader-reveal.mp4`
const GOLDEN_FLASH_SECONDS = 5.92;

type PreloaderStage = "idle" | "playing" | "opening";

export function Preloader() {
  const { preloaderDone, setPreloaderDone } = useMotionSystem();
  const { prefersReducedMotion } = useDeviceCapabilities();

  const overlayRef = useRef<HTMLDivElement>(null);
  const flashVeilRef = useRef<HTMLDivElement>(null);
  const stageFrameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasExitedRef = useRef(false);

  const [stage, setStage] = useState<PreloaderStage>("idle");
  const [mountedOverlay, setMountedOverlay] = useState(true);

  const triggerGoldenFlashOpen = useCallback(() => {
    if (hasExitedRef.current) return;
    hasExitedRef.current = true;
    setStage("opening");

    const overlay = overlayRef.current;
    const veil = flashVeilRef.current;
    const frame = stageFrameRef.current;

    document.documentElement.style.overflow = "";
    setPreloaderDone(true);

    if (!overlay || prefersReducedMotion) {
      setMountedOverlay(false);
      return;
    }

    overlay.style.pointerEvents = "none";

    const tl = gsap.timeline({
      onComplete: () => {
        setMountedOverlay(false);
      },
    });

    if (veil) {
      tl.fromTo(
        veil,
        { opacity: 0.15, scale: 0.45 },
        { opacity: 0.92, scale: 1.55, duration: 0.42, ease: "power2.out" },
        0
      ).to(
        veil,
        { opacity: 0, scale: 2.05, duration: 0.52, ease: "power3.inOut" },
        0.38
      );
    }

    if (frame) {
      tl.to(
        frame,
        {
          scale: 1.12,
          opacity: 0,
          duration: 0.65,
          ease: "power3.inOut",
        },
        0.12
      );
    }

    tl.to(
      overlay,
      {
        opacity: 0,
        duration: 0.68,
        ease: "power3.inOut",
      },
      0.22
    );
  }, [prefersReducedMotion, setPreloaderDone]);

  // Lock page scroll strictly while preloader overlay is mounted and active
  useEffect(() => {
    if (!mountedOverlay || preloaderDone || hasExitedRef.current) {
      document.documentElement.style.overflow = "";
      return;
    }

    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mountedOverlay, preloaderDone]);

  // Pre-buffer the video once the initial logo has painted so clicking plays without lag
  useEffect(() => {
    if (!mountedOverlay || preloaderDone) return;
    const timer = window.setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.preload = "auto";
      }
    }, 150);

    return () => window.clearTimeout(timer);
  }, [mountedOverlay, preloaderDone]);

  // Monitor playback timestamp cleanly to fire the Home opening animation right on the golden flash
  useEffect(() => {
    if (stage !== "playing") return;
    let rafId = 0;

    const tick = () => {
      const video = videoRef.current;
      if (video && video.currentTime >= GOLDEN_FLASH_SECONDS) {
        triggerGoldenFlashOpen();
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [stage, triggerGoldenFlashOpen]);

  const handleBringToLife = async () => {
    if (stage !== "idle" || hasExitedRef.current) return;

    triggerSiteMusicStart();
    setStage("playing");

    const video = videoRef.current;
    if (!video) {
      triggerGoldenFlashOpen();
      return;
    }

    try {
      video.currentTime = 0;
      video.muted = true;
      await video.play();
    } catch {
      triggerGoldenFlashOpen();
    }
  };

  if (!mountedOverlay) return null;

  const showingVideo = stage !== "idle";

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Welcome to ${SITE_CONFIG.name}`}
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[#2d1e16] text-[#fcf6ea]"
    >
      {/* Warm golden burst veil aligned with the video's flash timestamp */}
      <div
        ref={flashVeilRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-1/2 z-30 h-[120vmax] w-[120vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
        style={{
          background:
            "radial-gradient(circle, rgba(255,244,209,0.96) 0%, rgba(245,184,65,0.82) 34%, rgba(217,56,30,0.42) 66%, transparent 100%)",
        }}
      />

      {/* Minimal Top Brand Label */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1360px] items-center justify-between px-5 pt-5 sm:px-10">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#fcf6ea]/75">
          {SITE_CONFIG.name} · MCKVIE
        </span>
      </div>

      {/* Centered Stage: Official Logo First -> Transitions To Video On Click */}
      <div
        ref={stageFrameRef}
        className="relative z-20 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 pb-8 pt-2 sm:px-8"
      >
        <div className="relative aspect-video w-[min(92vw,760px)] overflow-hidden rounded-2xl bg-[#2d1e16]">
          {/* Step 1: Official UTOPIA 2K27 Logo shown first */}
          <div
            className={`absolute inset-0 z-10 flex items-center justify-center bg-[#2d1e16] transition-all duration-300 ${
              showingVideo ? "pointer-events-none scale-95 opacity-0" : "scale-100 opacity-100"
            }`}
          >
            <Image
              src={BRAND_ASSETS.assets.officialLogoJpg}
              alt={`${SITE_CONFIG.name} official logo`}
              width={360}
              height={360}
              priority
              unoptimized
              className="h-[78%] w-auto object-contain"
            />
          </div>

      {/* Step 2: Animation Video revealed when "Bring the logo to life" is clicked */}
          <video
            ref={videoRef}
            src="/videos/preloader-reveal.mp4"
            poster="/videos/preloader-poster.webp"
            preload="metadata"
            playsInline
            muted
            disablePictureInPicture
            onError={triggerGoldenFlashOpen}
            onTimeUpdate={() => {
              if (
                stage === "playing" &&
                videoRef.current &&
                videoRef.current.currentTime >= GOLDEN_FLASH_SECONDS
              ) {
                triggerGoldenFlashOpen();
              }
            }}
            onEnded={triggerGoldenFlashOpen}
            className={`h-full w-full bg-[#2b2017] object-contain transition-opacity duration-300 ${
              showingVideo ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-2xl shadow-[inset_0_0_48px_18px_#2d1e16]"
          />
        </div>

        <div className="mt-6 flex min-h-[3.5rem] items-center justify-center">
          {stage === "idle" && (
            <button
              type="button"
              onClick={() => void handleBringToLife()}
              className="group inline-flex items-center gap-2.5 rounded-full border-2 border-[#f5b841] bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-7 py-3.5 text-sm font-extrabold uppercase tracking-[0.14em] text-[#fcf6ea] shadow-[0_16px_42px_rgba(245,184,65,0.34)] transition-transform hover:scale-[1.04] active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-[#fff3cc]" aria-hidden="true" />
              <span>Bring the logo to life</span>
            </button>
          )}
        </div>
      </div>

      {/* Subtle Bottom Prompt */}
      <div className="relative z-20 pb-5 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#fcf6ea]/50">
          {stage === "idle" ? "Click to awaken the crest & music" : "Awakening Echoes of Euphoria"}
        </p>
      </div>
    </div>
  );
}
