"use client";

import { useEffect, useRef } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";
import { useSkin } from "@/components/skins/SkinProvider";

function hslToRgbTuple(h: number, sPct: number, lPct: number): [number, number, number] {
  const s = sPct / 100;
  const l = lPct / 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;

  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  return [r + m, g + m, b + m];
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

    float waveA = sin(p.x * 2.4 + uTime * 0.32 + cos(p.y * 1.9 - uTime * 0.22));
    float waveB = cos(p.y * 3.1 - uTime * 0.26 + sin(p.x * 2.2 + uTime * 0.14));
    float wash = smoothstep(-1.0, 1.4, waveA + waveB) * 0.065;
    float halo = exp(-dMouse * 2.4) * 0.095;

    vec3 col = mix(uBg, uAccent, clamp(wash + halo, 0.0, 0.14));
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function HeroWebGLCanvas() {
  const { skin } = useSkin();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let rafId = 0;
    let renderer: Renderer | null = null;

    try {
      renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio, 1.5), alpha: false });
      const gl = renderer.gl;
      const bgRgb = hslToRgbTuple(skin.palette.canvas.h, skin.palette.canvas.s, skin.palette.canvas.l);
      const accentRgb = hslToRgbTuple(skin.palette.accent.h, skin.palette.accent.s, skin.palette.accent.l);

      gl.clearColor(bgRgb[0], bgRgb[1], bgRgb[2], 1);
      container.appendChild(gl.canvas);
      gl.canvas.style.width = "100%";
      gl.canvas.style.height = "100%";
      gl.canvas.style.display = "block";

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
        renderer.setSize(container.clientWidth, container.clientHeight);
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
        if (!document.hidden) {
          mouse[0] += (targetMouse[0] - mouse[0]) * 0.06;
          mouse[1] += (targetMouse[1] - mouse[1]) * 0.06;
          program.uniforms.uTime.value = (now - start) * 0.001;
          program.uniforms.uMouse.value = mouse;
          renderer?.render({ scene: mesh });
        }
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
      return;
    }
  }, [skin]);

  return <div ref={containerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
