"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useMotionSystem } from "@/components/motion/MotionProvider";
import { useSkin } from "@/components/skins/SkinProvider";
import { useDeviceTier } from "@/lib/useDeviceTier";
import { cn } from "@/lib/utils";

type CursorKind = "default" | "link" | "view" | "drag" | "magnetic" | "hidden";

const NATIVE_CURSOR_SELECTOR =
  "input, textarea, select, [contenteditable='true'], [data-cursor='hide']";

function resolveCursorKind(target: Element | null): CursorKind {
  if (!target) return "default";
  if (target.closest(NATIVE_CURSOR_SELECTOR)) return "hidden";

  const customEl = target.closest<HTMLElement>("[data-cursor]");
  if (customEl) {
    const mode = customEl.dataset.cursor;
    if (mode === "hide" || mode === "hidden") return "hidden";
    if (mode === "view" || mode === "drag" || mode === "magnetic" || mode === "default") {
      return mode;
    }
    return "link";
  }

  if (target.closest("a, button, [role='button'], summary")) {
    return "link";
  }

  return "default";
}

export function CustomCursor() {
  const pathname = usePathname();
  const { enableCursor } = useDeviceTier();
  const { skin } = useSkin();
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
      setNextKind(resolveCursorKind(target));
    };

    const hideCursor = () => {
      setNextVisible(false);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        document.documentElement.classList.remove("has-custom-cursor");
        hideCursor();
        return;
      }

      const wasHidden = !visibleRef.current;
      document.documentElement.classList.add("has-custom-cursor");
      lastPosRef.current = { x: e.clientX, y: e.clientY };

      if (wasHidden) {
        // Snap immediately to entry coordinates so the pointer never flies in from (0,0)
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

  // Re-evaluate element under cursor after route transitions so hover badges never stick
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
  const shape = skin.motion.cursorShape;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[92] will-change-transform"
    >
      <div
        className={cn(
          "transition-opacity duration-instant",
          isPill ? "translate-x-3 translate-y-3" : "-translate-x-1/2 -translate-y-1/2",
          visible && kind !== "hidden" ? "opacity-100" : "opacity-0"
        )}
      >
        {isPill ? (
          <div className="flex items-center justify-center rounded-pill border border-ink bg-highlight px-3 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-highlight-ink shadow-[2px_2px_0_var(--color-text)]">
            {label}
          </div>
        ) : (
          <div
            className={cn(
              "transition-all duration-fast ease-enter",
              shape === "crosshair-diamond" && "rotate-45",
              kind === "link" || kind === "magnetic"
                ? "h-8 w-8 rounded-full border-2 border-accent bg-accent/15"
                : shape === "halo-ring"
                  ? "h-5 w-5 rounded-full border-2 border-accent bg-transparent"
                  : shape === "crosshair-diamond"
                    ? "h-3.5 w-3.5 border-2 border-accent bg-bg"
                    : shape === "vinyl-needle"
                      ? "h-4 w-4 rounded-sm border border-ink bg-accent"
                      : "h-3 w-3 rounded-full bg-accent ring-4 ring-accent/20"
            )}
          />
        )}
      </div>
    </div>
  );
}
