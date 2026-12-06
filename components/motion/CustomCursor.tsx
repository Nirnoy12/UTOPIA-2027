"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useDeviceTier } from "@/lib/useDeviceTier";
import { cn } from "@/lib/utils";

type CursorKind = "default" | "link" | "view" | "drag" | "magnetic" | "hidden";

export function CustomCursor() {
  const { enableCursor } = useDeviceTier();
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [kind, setKind] = useState<CursorKind>("hidden");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enableCursor) {
      document.documentElement.classList.remove("has-custom-cursor");
      return;
    }

    const root = rootRef.current;
    if (!root) return;

    const xTo = gsap.quickTo(root, "x", { duration: 0.16, ease: "power3.out" });
    const yTo = gsap.quickTo(root, "y", { duration: 0.16, ease: "power3.out" });

    let active = false;
    let lastX = -100;
    let lastY = -100;

    const updateKindAtPoint = (target: HTMLElement | null) => {
      if (!target) return;

      if (target.closest("input, textarea, select, [data-cursor='hide']")) {
        setKind("hidden");
        return;
      }

      const customEl = target.closest<HTMLElement>("[data-cursor]");
      if (customEl) {
        const mode = customEl.dataset.cursor as CursorKind;
        setKind(mode || "link");
        return;
      }

      if (target.closest("a, button, [role='button']")) {
        setKind("link");
        return;
      }

      setKind("default");
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!active) {
        active = true;
        document.documentElement.classList.add("has-custom-cursor");
        setVisible(true);
      }
      lastX = e.clientX;
      lastY = e.clientY;
      xTo(e.clientX);
      yTo(e.clientY);
      updateKindAtPoint(e.target as HTMLElement | null);
    };

    const onScroll = () => {
      if (!active || lastX < 0 || lastY < 0) return;
      const el = document.elementFromPoint(lastX, lastY) as HTMLElement | null;
      updateKindAtPoint(el);
    };

    const onLeave = () => {
      setVisible(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [enableCursor]);

  if (!enableCursor) return null;

  const isPill = kind === "view" || kind === "drag";
  const label = kind === "view" ? "VIEW" : kind === "drag" ? "DRAG" : "";

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed left-0 top-0 z-[90] transition-opacity duration-fast",
        isPill ? "translate-x-3 translate-y-3" : "-translate-x-1/2 -translate-y-1/2",
        visible && kind !== "hidden" ? "opacity-100" : "opacity-0"
      )}
    >
      <div
        ref={ringRef}
        className={cn(
          "flex items-center justify-center rounded-pill border transition-all duration-fast ease-enter",
          isPill
            ? "h-7 min-w-[3.75rem] border-accent bg-accent/95 px-2.5 text-accent-ink shadow-elev-3"
            : kind === "link" || kind === "magnetic"
              ? "h-12 w-12 border-accent/70 bg-accent/10"
              : "h-8 w-8 border-border-strong/80 bg-transparent"
        )}
      >
        {isPill ? (
          <span className="font-mono text-[10px] font-bold tracking-[0.16em]">{label}</span>
        ) : (
          <div
            ref={dotRef}
            className={cn(
              "rounded-full bg-accent transition-transform duration-fast",
              kind === "link" || kind === "magnetic" ? "h-1.5 w-1.5 scale-125" : "h-1.5 w-1.5"
            )}
          />
        )}
      </div>
    </div>
  );
}
