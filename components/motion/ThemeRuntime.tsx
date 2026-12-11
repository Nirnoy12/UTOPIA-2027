"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useSkin } from "@/components/skins/SkinProvider";
import { ENV } from "@/lib/env";
import { isValidSkinId, THEME_SKIN_LIST } from "@/lib/skins";

export function ThemeRuntime() {
  const searchParams = useSearchParams();
  const { skinId, setSkinId } = useSkin();

  useEffect(() => {
    const querySkin = searchParams.get("skin") ?? searchParams.get("theme");
    if (ENV.enableThemeSwitcher && isValidSkinId(querySkin) && querySkin !== skinId) {
      setSkinId(querySkin);
    }
  }, [searchParams, setSkinId, skinId]);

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
      data-shatter-ignore="true"
      aria-label="Festival theme skin switcher"
      className="fixed bottom-4 right-4 z-[80] hidden items-center gap-1 rounded-pill border border-ink bg-surface-elevated px-2.5 py-1.5 shadow-[2px_2px_0_var(--color-text)] lg:flex"
    >
      <span className="px-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
        Skin
      </span>
      {THEME_SKIN_LIST.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => setSkinId(item.id)}
          className={`rounded-pill px-2.5 py-1 text-[11px] font-medium transition-colors ${
            skinId === item.id
              ? "bg-accent text-accent-ink"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          {item.shortLabel}
        </button>
      ))}
    </div>
  );
}
