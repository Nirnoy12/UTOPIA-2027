"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ENV, ThemePresetId } from "@/lib/env";

const PRESETS: Array<{ id: ThemePresetId; label: string }> = [
  { id: "heritage-press", label: "Heritage Modern" },
  { id: "folk-canvas", label: "Folk Canvas" },
  { id: "festival-bazaar", label: "Festival Bazaar" },
];

export function ThemeRuntime() {
  const searchParams = useSearchParams();
  const [preset, setPreset] = useState<ThemePresetId>(ENV.themePreset);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", preset);
  }, [preset]);

  useEffect(() => {
    const grayscale = searchParams.get("grayscale") === "1";
    if (grayscale) {
      document.documentElement.setAttribute("data-grayscale", "true");
    } else {
      document.documentElement.removeAttribute("data-grayscale");
    }
  }, [searchParams]);

  if (!ENV.enableThemeSwitcher) return null;

  return (
    <div
      aria-label="Festival preset switcher"
      className="fixed bottom-4 right-4 z-[80] hidden items-center gap-1.5 rounded-pill border border-ink bg-surface-elevated px-2.5 py-1.5 shadow-[2px_2px_0_var(--color-text)] lg:flex"
    >
      <span className="px-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
        Direction
      </span>
      {PRESETS.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => setPreset(item.id)}
          className={`rounded-pill px-2.5 py-1 text-[11px] font-medium transition-colors ${
            preset === item.id
              ? "bg-accent text-accent-ink"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
