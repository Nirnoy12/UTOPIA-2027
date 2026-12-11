"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Sliders, Sparkles } from "lucide-react";
import { useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ShaderMode = "off" | "flare" | "prism" | "bend";

const PRESET_IMAGES = [
  { id: "courtyard", label: "Courtyard Twilight", src: "/images/art/hero-courtyard.jpg" },
  { id: "nritya", label: "Nritya Silk", src: "/images/art/dance-nritya.jpg" },
  { id: "alaap", label: "Alaap & Brass", src: "/images/art/music-alaap.jpg" },
  { id: "stage", label: "Main Stage Pavilion", src: "/images/art/sponsor-stage.jpg" },
] as const;

const SHADER_MODES: Array<{ id: ShaderMode; label: string; modeIndex: number; hint: string }> = [
  { id: "off", label: "Off", modeIndex: 0, hint: "Clean reference frame" },
  { id: "flare", label: "Flare", modeIndex: 1, hint: "Cursor-tracked warm stage flare" },
  { id: "prism", label: "Prism", modeIndex: 2, hint: "Radial RGB chromatic zoom blur" },
  { id: "bend", label: "Bend", modeIndex: 3, hint: "Spherical barrel optics + ripple" },
];

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;
  uniform sampler2D uTex;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform float uAmount;
  uniform float uMode;
  uniform float uTime;
  varying vec2 vUv;

  vec2 coverUv(vec2 uv, vec2 res, float texAspect) {
    float viewAspect = res.x / max(res.y, 1.0);
    vec2 s = uv;
    if (viewAspect > texAspect) {
      float scale = viewAspect / texAspect;
      s.y = (uv.y - 0.5) / scale + 0.5;
    } else {
      float scale = texAspect / viewAspect;
      s.x = (uv.x - 0.5) / scale + 0.5;
    }
    return clamp(s, 0.002, 0.998);
  }

  void main() {
    vec2 center = uMouse;
    vec2 offset = vUv - center;
    float dist = length(offset);
    float amt = uAmount;

    vec2 uv = vUv;

    if (uMode > 2.5) {
      // BEND: Spherical optic warp + liquid stage pulse
      float warp = pow(dist, 1.45) * 0.42 * amt;
      uv = center + offset * (1.0 - warp + sin(dist * 18.0 - uTime * 2.2) * 0.015 * amt);
    }

    vec2 baseUv = coverUv(uv, uResolution, 1.45);
    vec3 col = texture2D(uTex, baseUv).rgb;

    if (uMode > 1.5 && uMode < 2.5) {
      // PRISM: Radial chromatic zoom dispersion
      vec2 dir = normalize(offset + vec2(0.0001)) * dist * 0.065 * amt;
      float r = texture2D(uTex, coverUv(uv + dir * 1.4, uResolution, 1.45)).r;
      float g = texture2D(uTex, coverUv(uv + dir * 0.4, uResolution, 1.45)).g;
      float b = texture2D(uTex, coverUv(uv - dir * 1.1, uResolution, 1.45)).b;
      col = vec3(r, g, b);
    }

    if (uMode > 0.5 && uMode < 1.5) {
      // FLARE: Warm anamorphic amber & vermilion stage bloom
      float spot = exp(-dist * (3.6 - 1.6 * clamp(amt, 0.0, 1.5)));
      float streak = exp(-abs(offset.y) * 26.0) * exp(-abs(offset.x) * 2.2) * amt;
      col += vec3(1.0, 0.62, 0.22) * spot * 0.48 * amt;
      col += vec3(0.95, 0.28, 0.14) * streak * 0.55;
    }

    // Subtle film vignette so overlaid typography reads crisply
    float vig = smoothstep(0.92, 0.25, length(vUv - 0.5));
    col *= mix(0.62, 1.0, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function DistortionSandbox() {
  const hostRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  const [mode, setMode] = useState<ShaderMode>("prism");
  const [amount, setAmount] = useState<number>(85);
  const [imageIdx, setImageIdx] = useState<number>(0);

  const stateRef = useRef({ mode: 2, amount: 0.85, tx: 0.5, ty: 0.5, x: 0.5, y: 0.5 });

  useEffect(() => {
    const found = SHADER_MODES.find((m) => m.id === mode);
    stateRef.current.mode = found ? found.modeIndex : 0;
  }, [mode]);

  useEffect(() => {
    stateRef.current.amount = amount / 100;
  }, [amount]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const host = hostRef.current;
    if (!host) return;

    let rafId = 0;
    let disposed = false;

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      preserveDrawingBuffer: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const loader = new THREE.TextureLoader();
    const initialTex = loader.load(PRESET_IMAGES[imageIdx].src);
    initialTex.colorSpace = THREE.SRGBColorSpace;

    const material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: {
        uTex: { value: initialTex },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uResolution: { value: new THREE.Vector2(host.clientWidth, host.clientHeight) },
        uAmount: { value: stateRef.current.amount },
        uMode: { value: stateRef.current.mode },
        uTime: { value: 0 },
      },
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      stateRef.current.tx = (e.clientX - rect.left) / Math.max(rect.width, 1);
      stateRef.current.ty = 1 - (e.clientY - rect.top) / Math.max(rect.height, 1);
    };

    const onResize = () => {
      if (!host || disposed) return;
      renderer.setSize(host.clientWidth, host.clientHeight);
      material.uniforms.uResolution.value.set(host.clientWidth, host.clientHeight);
    };

    host.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);

    const start = performance.now();

    const tick = (now: number) => {
      if (disposed) return;
      stateRef.current.x += (stateRef.current.tx - stateRef.current.x) * 0.1;
      stateRef.current.y += (stateRef.current.ty - stateRef.current.y) * 0.1;

      material.uniforms.uMouse.value.set(stateRef.current.x, stateRef.current.y);
      material.uniforms.uAmount.value = stateRef.current.amount;
      material.uniforms.uMode.value = stateRef.current.mode;
      material.uniforms.uTime.value = (now - start) * 0.001;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      host.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      initialTex.dispose();
      quad.geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [imageIdx, prefersReducedMotion]);

  const currentPreset = PRESET_IMAGES[imageIdx];
  const currentModeInfo = SHADER_MODES.find((m) => m.id === mode);

  return (
    <div className="relative overflow-hidden rounded-[1.5rem] border border-[#fcf6ea]/15 bg-[#090c14] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
      {/* Header Metadata Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#fcf6ea]/15 bg-[#0b0f1a]/90 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2 text-xs text-[#fcf6ea]">
          <Sparkles className="h-3.5 w-3.5 text-highlight" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
            Live Stage Optics Shader
          </span>
        </div>

        {/* Source Artwork Switcher Pills */}
        <div className="flex flex-wrap gap-1.5">
          {PRESET_IMAGES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setImageIdx(idx)}
              className={cn(
                "rounded-full px-3 py-1 text-[11px] font-medium transition-colors",
                imageIdx === idx
                  ? "bg-[#fcf6ea] text-[#07090f]"
                  : "border border-[#fcf6ea]/20 bg-[#fcf6ea]/5 text-[#fcf6ea]/70 hover:text-[#fcf6ea]"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive GLSL Viewport */}
      <div
        ref={hostRef}
        data-cursor="view"
        className="relative h-[320px] w-full cursor-crosshair overflow-hidden sm:h-[440px]"
      >
        {prefersReducedMotion && (
          <Image
            src={currentPreset.src}
            alt={currentPreset.label}
            fill
            sizes="(max-width: 768px) 100vw, 1100px"
            className="object-cover"
          />
        )}

        {/* Overlaid Interactive Hint & Bottom Glass Controls */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-[#fcf6ea]/20 bg-[#07090f]/65 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#fcf6ea]/85 backdrop-blur-md">
              Move pointer or tap across stage · {currentModeInfo?.hint}
            </span>
          </div>

          <div className="pointer-events-auto flex flex-col gap-3 rounded-2xl border border-[#fcf6ea]/20 bg-[#07090f]/75 p-3 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-3.5">
            {/* Glassmorphic Mode Pills */}
            <div role="radiogroup" aria-label="Shader Distortion Mode" className="flex flex-wrap gap-1.5">
              {SHADER_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  aria-pressed={mode === m.id}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all",
                    mode === m.id
                      ? "bg-highlight text-[#07090f] shadow-[0_0_20px_rgba(245,184,65,0.45)]"
                      : "border border-[#fcf6ea]/15 bg-[#fcf6ea]/5 text-[#fcf6ea]/80 hover:border-[#fcf6ea]/35 hover:text-[#fcf6ea]"
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Amount Percentage Slider */}
            <label className="flex items-center gap-3 text-xs text-[#fcf6ea]">
              <Sliders className="h-3.5 w-3.5 text-highlight" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#fcf6ea]/70">
                Amount
              </span>
              <input
                type="range"
                min={0}
                max={180}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="h-1.5 w-28 accent-[#f5b841] sm:w-36"
              />
              <span className="w-10 text-right font-mono text-xs font-semibold tabular-nums-strict text-highlight">
                {amount}%
              </span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
