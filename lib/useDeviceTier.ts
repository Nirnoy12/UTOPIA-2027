"use client";

import { useDeviceCapabilities, type DeviceMotionCapabilities } from "@/lib/motion/capabilities";

export type ExperienceTier = "desktop" | "mobile" | "reduced";
export type DeviceCapabilities = DeviceMotionCapabilities;

export function useDeviceTier(): DeviceCapabilities {
  return useDeviceCapabilities();
}
