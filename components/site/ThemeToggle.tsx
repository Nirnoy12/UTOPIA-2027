"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark";

const THEME_STORAGE_KEY = "utopia-theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* Private browsing can block storage; the theme still applies for this visit. */
    }
    setTheme(next);
  }

  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} theme`}
      data-cursor="action"
      className="flex items-center gap-2.5 rounded-full border border-foreground/25 px-4 py-3 font-body text-xs uppercase tracking-[0.14em] transition-colors duration-500 hover:border-ember"
    >
      <span
        aria-hidden
        className={cn(
          "size-3 rounded-full border border-foreground transition-colors duration-500",
          theme === "light" ? "bg-foreground" : "bg-transparent",
        )}
      />
      <span>{nextTheme}</span>
    </button>
  );
}
