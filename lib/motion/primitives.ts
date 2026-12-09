"use client";

import gsap from "gsap";
import SplitType from "split-type";
import { beatClock } from "@/lib/motion/beatClock";
import { NAMED_EASINGS } from "@/lib/motion/easings";
import { ThemeSkin } from "@/lib/skins/contract";

export type ClipShapeType = "rect" | "circle" | "polygon" | "organic-ink";

/** Masked baseline line rise inside overflow-hidden containers */
export function maskLineReveal(
  targets: gsap.TweenTarget,
  opts?: { duration?: number; stagger?: number; ease?: string; delay?: number }
) {
  return gsap.from(targets, {
    yPercent: 105,
    duration: opts?.duration ?? 0.72,
    stagger: opts?.stagger ?? 0.065,
    delay: opts?.delay ?? 0,
    ease: opts?.ease ?? NAMED_EASINGS.press.gsap,
    clearProps: "transform",
  });
}

/** Accessible SplitType headline reveal keeping original DOM aria-label intact */
export function splitReveal(
  el: HTMLElement,
  opts?: { duration?: number; stagger?: number; ease?: string; types?: "lines,words" | "lines" }
) {
  const split = new SplitType(el, { types: opts?.types ?? "lines,words" });
  split.lines?.forEach((line) => {
    line.style.overflow = "hidden";
    line.style.paddingBottom = "0.08em";
    line.style.paddingRight = "0.06em";
  });

  const nodes = split.words && split.words.length > 0 ? split.words : split.lines ?? [];
  const tween =
    nodes.length > 0
      ? gsap.from(nodes, {
          yPercent: 108,
          duration: opts?.duration ?? 0.78,
          stagger: opts?.stagger ?? 0.065,
          ease: opts?.ease ?? NAMED_EASINGS.press.gsap,
          clearProps: "transform",
        })
      : null;

  return {
    tween,
    revert: () => split.revert(),
  };
}

/** Non-opacity GPU clip-path geometry reveals */
export function clipPathReveal(
  target: gsap.TweenTarget,
  shape: ClipShapeType = "rect",
  opts?: { duration?: number; ease?: string; origin?: string }
) {
  const fromClip: Record<ClipShapeType, string> = {
    rect: "inset(100% 0% 0% 0%)",
    circle: `circle(0% at ${opts?.origin ?? "50% 50%"})`,
    polygon: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
    "organic-ink": "polygon(18% 48%, 52% 45%, 80% 50%, 62% 58%, 35% 56%)",
  };
  const toClip: Record<ClipShapeType, string> = {
    rect: "inset(0% 0% 0% 0%)",
    circle: `circle(140% at ${opts?.origin ?? "50% 50%"})`,
    polygon: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    "organic-ink": "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
  };

  return gsap.fromTo(
    target,
    { clipPath: fromClip[shape] },
    {
      clipPath: toClip[shape],
      duration: opts?.duration ?? 0.7,
      ease: opts?.ease ?? NAMED_EASINGS.inkSpread.gsap,
      clearProps: "clipPath",
    }
  );
}

/** Multi-layer bg/mid/fg pointer & idle depth parallax */
export function depthParallax(
  container: HTMLElement,
  layers: Array<{ el: HTMLElement | null; depth: number }>,
  strength = 18
) {
  const setters = layers
    .filter((l): l is { el: HTMLElement; depth: number } => Boolean(l.el))
    .map((layer) => ({
      depth: layer.depth,
      xTo: gsap.quickTo(layer.el, "x", { duration: 0.72, ease: "power3.out" }),
      yTo: gsap.quickTo(layer.el, "y", { duration: 0.72, ease: "power3.out" }),
      el: layer.el,
    }));

  const onMove = (e: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    for (const s of setters) {
      s.xTo(nx * strength * s.depth);
      s.yTo(ny * strength * s.depth);
    }
  };

  const onLeave = () => {
    for (const s of setters) {
      s.xTo(0);
      s.yTo(0);
    }
  };

  container.addEventListener("pointermove", onMove, { passive: true });
  container.addEventListener("pointerleave", onLeave);

  return () => {
    container.removeEventListener("pointermove", onMove);
    container.removeEventListener("pointerleave", onLeave);
    setters.forEach((s) => gsap.set(s.el, { clearProps: "x,y" }));
  };
}

/** Skin-aware scene / route transition clip presets (capped <= 700ms) */
export function sceneTransition(skin: ThemeSkin, direction: "forward" | "back") {
  const style = skin.motion.routeWipeStyle;
  if (style === "radial-iris") {
    return {
      initial: { clipPath: "circle(0% at 50% 50%)" },
      enter: { clipPath: "circle(140% at 50% 50%)" },
      leave: { clipPath: "circle(0% at 50% 50%)" },
    };
  }
  if (style === "chamfer-slice") {
    return {
      initial: { clipPath: direction === "forward" ? "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)" : "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)" },
      enter: { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
      leave: { clipPath: direction === "forward" ? "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)" : "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)" },
    };
  }
  return {
    initial: { clipPath: direction === "forward" ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" },
    enter: { clipPath: "inset(0% 0% 0% 0%)" },
    leave: { clipPath: direction === "forward" ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)" },
  };
}

/** Scroll-velocity driven headline skew & micro-tracking */
export function velocityType(el: HTMLElement, velocity: number, maxSkew = 3.5) {
  const clamped = Math.max(-maxSkew, Math.min(maxSkew, velocity * 0.0022));
  gsap.to(el, {
    skewX: clamped,
    duration: 0.35,
    ease: NAMED_EASINGS.settle.gsap,
    overwrite: "auto",
  });
}

/** Desktop fine-pointer magnetic pull with spring settle */
export function magneticHover(el: HTMLElement, strength = 0.24) {
  const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
  const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });

  const onMove = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    xTo((e.clientX - (r.left + r.width / 2)) * strength);
    yTo((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onLeave = () => {
    xTo(0);
    yTo(0);
  };

  el.addEventListener("pointermove", onMove, { passive: true });
  el.addEventListener("pointerleave", onLeave);
  return () => {
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerleave", onLeave);
  };
}

/** Vector path self-draw animation */
export function strokeDraw(
  paths: SVGGeometryElement[] | NodeListOf<SVGGeometryElement>,
  opts?: { duration?: number; stagger?: number; ease?: string }
) {
  paths.forEach((path) => {
    const len = path.getTotalLength?.() ?? 420;
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
  });
  return gsap.to(paths, {
    strokeDashoffset: 0,
    duration: opts?.duration ?? 0.9,
    stagger: opts?.stagger ?? 0.025,
    ease: opts?.ease ?? NAMED_EASINGS.press.gsap,
  });
}

/** Ink-spread radial or irregular edge reveal */
export function inkSpread(target: gsap.TweenTarget, origin = "50% 50%", duration = 0.65) {
  return clipPathReveal(target, "circle", { origin, duration, ease: NAMED_EASINGS.inkSpread.gsap });
}

/** Woodblock stamp thud: anticipation -> rapid strike -> contact micro-settle (zero hidden opacity) */
export function stampLand(target: gsap.TweenTarget, delay = 0) {
  const tl = gsap.timeline({ delay });
  tl.fromTo(
    target,
    { scale: 1.07, y: -4 },
    {
      scale: 0.985,
      y: 1,
      duration: 0.18,
      ease: NAMED_EASINGS.press.gsap,
    }
  )
    .to(target, {
      x: 1.5,
      duration: 0.04,
      ease: "power1.inOut",
    })
    .to(target, {
      scale: 1,
      x: 0,
      y: 0,
      duration: 0.13,
      ease: NAMED_EASINGS.settle.gsap,
      clearProps: "transform",
    });
  return tl;
}

/** Discrete metric counter stepping cleanly in sync with BeatClock accents */
export function counterOnBeat(
  el: HTMLElement,
  targetValue: number,
  opts?: { steps?: number; formatter?: (v: number) => string; onComplete?: () => void }
): () => void {
  const totalSteps = Math.max(4, opts?.steps ?? 8);
  let step = 0;
  const format = opts?.formatter ?? ((v: number) => v.toLocaleString("en-IN"));

  const unsub = beatClock.subscribe((snap) => {
    if (snap.degraded) {
      el.textContent = format(targetValue);
      unsub();
      opts?.onComplete?.();
      return;
    }
    if (!snap.isAccent && !snap.isSam) return;
    step = Math.min(totalSteps, step + 1);
    const val = Math.round((targetValue * step) / totalSteps);
    el.textContent = format(val);
    if (step >= totalSteps) {
      unsub();
      opts?.onComplete?.();
    }
  });

  return unsub;
}

/** Continuous scrolling ticker accelerated/skewed subtly by scroll velocity */
export function tickerWithVelocity(trackEl: HTMLElement, baseDurationSec = 26) {
  const tween = gsap.to(trackEl, {
    xPercent: -50,
    duration: baseDurationSec,
    ease: "none",
    repeat: -1,
  });

  const bumpVelocity = (scrollVelocity: number) => {
    const boost = 1 + Math.min(2.2, Math.abs(scrollVelocity) * 0.0012);
    tween.timeScale(boost);
    velocityType(trackEl, scrollVelocity, 3);
  };

  return {
    tween,
    bumpVelocity,
    kill: () => tween.kill(),
  };
}
