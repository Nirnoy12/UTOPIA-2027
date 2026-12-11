"use client";

export type RouteIntroVariant =
  | "horizon-split"
  | "deck-fan"
  | "iris-portal"
  | "orbital-dial"
  | "focus-pull"
  | "press-stamp"
  | "horizon-line"
  | "diagonal-slash"
  | "prism-glitch";

interface RouteIntroProps {
  variant: RouteIntroVariant;
  chapterCode: string;
  label: string;
  className?: string;
}

/**
 * Room transition signature hook. Intentionally renders no bright overlay or
 * secondary flicker bars on mount so DreamMistTransition handles every route
 * transition in a calm, photosensitive-safe right-to-left dark veil swipe.
 */
export function RouteIntro(props: RouteIntroProps) {
  void props;
  return null;
}
