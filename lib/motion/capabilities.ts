"use client";

import { useEffect, useState } from "react";
import { MOTION_TOKENS } from "@/lib/motion/easings";

export type CapabilityTier = "high" | "mid" | "mobile" | "reduced";

export interface DeviceMotionCapabilities {
  capabilityTier: CapabilityTier;
  /** Legacy-friendly coarse tier kept intact for existing routes */
  tier: "desktop" | "mobile" | "reduced";
  isDesktopPointer: boolean;
  isTouch: boolean;
  prefersReducedMotion: boolean;
  isLowEnd: boolean;
  enableWebGL: boolean;
  enableCursor: boolean;
  enableLenis: boolean;
  hydrated: boolean;
}

const DEFAULT_CAPABILITIES: DeviceMotionCapabilities = {
  capabilityTier: "mobile",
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

export function useDeviceCapabilities(): DeviceMotionCapabilities {
  const [caps, setCaps] = useState<DeviceMotionCapabilities>(DEFAULT_CAPABILITIES);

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
        deviceMemory?: number;
      };

      const saveData = Boolean(nav.connection?.saveData);
      const cores = nav.hardwareConcurrency ?? 4;
      const memory = nav.deviceMemory ?? 8;
      const isLowEnd = saveData || cores <= 2 || memory <= 2;

      let capabilityTier: CapabilityTier = isDesktopPointer ? "high" : "mobile";
      if (prefersReducedMotion || isLowEnd) {
        capabilityTier = "reduced";
      } else if (isDesktopPointer && cores <= 4) {
        capabilityTier = "mid";
      }

      const tier: "desktop" | "mobile" | "reduced" =
        capabilityTier === "reduced"
          ? "reduced"
          : capabilityTier === "high" || capabilityTier === "mid"
            ? "desktop"
            : "mobile";

      setCaps({
        capabilityTier,
        tier,
        isDesktopPointer,
        isTouch,
        prefersReducedMotion,
        isLowEnd,
        enableWebGL: capabilityTier === "high",
        enableCursor: isDesktopPointer && capabilityTier !== "reduced",
        enableLenis: (capabilityTier === "high" || capabilityTier === "mid") && !prefersReducedMotion,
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
