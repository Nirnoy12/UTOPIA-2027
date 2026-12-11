"use client";

import { domToCanvas } from "modern-screenshot";

const TRANSPARENT_1PX =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

/**
 * Captures the live rendered DOM viewport (layout, colors, images, canvases, styles)
 * in ~30-50ms for the Three.js triangle shatter transition.
 * Disables heavy multi-megabyte font-woff2 re-fetching on click so Slide('out') starts instantaneously.
 */
export async function captureViewportCanvas(): Promise<HTMLCanvasElement | null> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return null;
  }

  try {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const sy = window.scrollY;
    const bodyBg = window.getComputedStyle(document.body).backgroundColor || "#07090f";

    const fullCanvas = await domToCanvas(document.body, {
      width: vw,
      height: vh,
      scale: 0.48,
      backgroundColor: bodyBg,
      timeout: 1500,
      font: false,
      fetchFn: async (url) => {
        if (url.includes("%23") || url.includes("#") || url.startsWith("data:")) {
          return url.startsWith("data:") ? url : TRANSPARENT_1PX;
        }
        return false;
      },
      filter: (node) => {
        if (node instanceof Element) {
          if (node.hasAttribute("data-shatter-ignore")) return false;
          if (node.classList.contains("paper-grain-overlay")) return false;
          // Cull off-screen sections strictly below the viewport so tall pages capture fast without shifting layout
          if (
            node instanceof HTMLElement &&
            (node.tagName === "FOOTER" ||
              node.tagName === "SECTION" ||
              node.parentElement?.id === "main-content")
          ) {
            const rect = node.getBoundingClientRect();
            if (rect.top > vh + 40 && !node.querySelector('[class*="fixed"]')) {
              return false;
            }
          }
        }
        return true;
      },
      onCloneNode: (cloned) => {
        if (sy <= 0 || !(cloned instanceof HTMLElement)) return;
        const mainEl = cloned.querySelector("#main-content");
        if (mainEl instanceof HTMLElement) {
          mainEl.style.marginTop = `-${sy}px`;
        }
      },
    });

    return fullCanvas;
  } catch {
    return null;
  }
}
