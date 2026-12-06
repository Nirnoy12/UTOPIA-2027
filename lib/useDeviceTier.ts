"use client";

import { useEffect, useState } from "react";
import { MOTION_TOKENS } from "./motion";

export type ExperienceTier = "desktop" | "mobile" | "reduced";

export interface DeviceCapabilities {
  tier: ExperienceTier;
  isDesktopPointer: boolean;
  isTouch: boolean;
  prefersReducedMotion: boolean;
  isLowEnd: boolean;
  enableWebGL: boolean;
  enableCursor: boolean;
  enableLenis: boolean;
  hydrated: boolean;
}

const DEFAULT_CAPABILITIES: DeviceCapabilities = {
  tier: "mobile",
  isDesktopPointer: false,
  isTouch: true,
  prefersReducedMotion: false,
  isLowEnd: false,
  enableWebGL: false,
  enableCursor: false,
  enableLenis: false,
  hydrated: false,
};

export function useDeviceTier(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>(DEFAULT_CAPABILITIES);

  useEffect(() => {
    const reducedMql = window.matchMedia(MOTION_TOKENS.breakpoints.reducedMotionQuery);
    const desktopMql = window.matchMedia(MOTION_TOKENS.breakpoints.desktopQuery);

    const evaluate = () => {
      const prefersReducedMotion = reducedMql.matches;
      const isDesktopPointer = desktopMql.matches;
      const isTouch = !isDesktopPointer;

      const nav = navigator as Navigator & {
        connection?: { saveData?: boolean };
        hardwareConcurrency?: number;
      };
      const saveData = Boolean(nav.connection?.saveData);
      const lowCores = typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2;
      const isLowEnd = saveData || lowCores;

      let tier: ExperienceTier = isDesktopPointer ? "desktop" : "mobile";
      if (prefersReducedMotion || isLowEnd) {
        tier = "reduced";
      }

      const fullDesktop = tier === "desktop";

      setCaps({
        tier,
        isDesktopPointer,
        isTouch,
        prefersReducedMotion,
        isLowEnd,
        enableWebGL: fullDesktop,
        enableCursor: fullDesktop,
        enableLenis: fullDesktop,
        hydrated: true,
      });
    };

    evaluate();
    reducedMql.addEventListener("change", evaluate);
    desktopMql.addEventListener("change", evaluate);
    return () => {
      reducedMql.removeEventListener("change", evaluate);
      desktopMql.removeEventListener("change", evaluate);
    };
  }, []);

  return caps;
}
