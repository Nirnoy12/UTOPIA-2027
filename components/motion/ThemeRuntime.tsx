"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ENV, ThemePresetId } from "@/lib/env";

const PRESETS: Array<{ id: ThemePresetId; label: string }> = [
  { id: "obsidian-amber", label: "Obsidian Amber" },
  { id: "midnight-crimson", label: "Midnight Crimson" },
  { id: "slate-emerald", label: "Slate Emerald" },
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
      aria-label="Theme preset switcher"
      className="fixed bottom-4 left-4 z-[80] hidden items-center gap-1.5 rounded-pill border border-border-strong bg-surface-elevated px-2.5 py-1.5 shadow-elev-3 lg:flex"
    >
      <span className="px-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
        Theme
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
