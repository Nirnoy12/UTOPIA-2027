"use client";

import { useEffect, useRef } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";

function hexToRgbTuple(hex: string): [number, number, number] {
  const clean = hex.trim().replace("#", "");
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16) / 255;
    const g = parseInt(clean[1] + clean[1], 16) / 255;
    const b = parseInt(clean[2] + clean[2], 16) / 255;
    return [r, g, b];
  }
  if (clean.length >= 6) {
    const r = parseInt(clean.slice(0, 2), 16) / 255;
    const g = parseInt(clean.slice(2, 4), 16) / 255;
    const b = parseInt(clean.slice(4, 6), 16) / 255;
    return [r, g, b];
  }
  return [0.96, 0.62, 0.04];
}

const VERTEX = /* glsl */ `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform vec3 uBg;
  uniform vec3 uAccent;
  varying vec2 vUv;

  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution.xy;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);
    float dMouse = length(p - m);

    float waveA = sin(p.x * 3.1 + uTime * 0.42 + cos(p.y * 2.3 - uTime * 0.25));
    float waveB = cos(p.y * 4.2 - uTime * 0.34 + sin(p.x * 2.8 + uTime * 0.18));
    float ribbon = exp(-abs(waveA + waveB) * 3.8);

    float halo = exp(-dMouse * 2.6) * 0.42;
    float vignette = smoothstep(1.35, 0.18, length(p));

    vec3 col = uBg;
    col += uAccent * (ribbon * 0.19 + halo * 0.28) * vignette;
    col += vec3(0.06, 0.06, 0.08) * ribbon * 0.35;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function HeroWebGLCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let rafId = 0;
    let renderer: Renderer | null = null;

    try {
      renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio, 1.5), alpha: false });
      const gl = renderer.gl;
      gl.clearColor(0.035, 0.035, 0.043, 1);
      container.appendChild(gl.canvas);
      gl.canvas.style.width = "100%";
      gl.canvas.style.height = "100%";
      gl.canvas.style.display = "block";

      const styles = getComputedStyle(document.documentElement);
      const bgRgb = hexToRgbTuple(styles.getPropertyValue("--color-bg") || "#09090b");
      const accentRgb = hexToRgbTuple(styles.getPropertyValue("--color-accent") || "#f59e0b");

      const mouse = [0.65, 0.42];
      const targetMouse = [0.65, 0.42];

      const geometry = new Triangle(gl);
      const program = new Program(gl, {
        vertex: VERTEX,
        fragment: FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uResolution: { value: [container.clientWidth, container.clientHeight] },
          uMouse: { value: mouse },
          uBg: { value: bgRgb },
          uAccent: { value: accentRgb },
        },
      });
      const mesh = new Mesh(gl, { geometry, program });

      const resize = () => {
        if (!renderer || !container) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        renderer.setSize(w, h);
        program.uniforms.uResolution.value = [gl.canvas.width, gl.canvas.height];
      };
      resize();

      const onMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        targetMouse[0] = (e.clientX - rect.left) / Math.max(rect.width, 1);
        targetMouse[1] = 1 - (e.clientY - rect.top) / Math.max(rect.height, 1);
      };

      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", onMove, { passive: true });

      const start = performance.now();
      const loop = (now: number) => {
        mouse[0] += (targetMouse[0] - mouse[0]) * 0.06;
        mouse[1] += (targetMouse[1] - mouse[1]) * 0.06;
        program.uniforms.uTime.value = (now - start) * 0.001;
        program.uniforms.uMouse.value = mouse;
        renderer?.render({ scene: mesh });
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onMove);
        if (gl.canvas.parentNode === container) {
          container.removeChild(gl.canvas);
        }
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      };
    } catch {
      // Fallback cleanly to CSS background if WebGL context is unavailable
      return;
    }
  }, []);

  return <div ref={containerRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
