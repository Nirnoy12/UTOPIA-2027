"use client";

import { useEffect, useRef } from "react";
import { useSkin } from "@/components/skins/SkinProvider";
import { useDeviceCapabilities } from "@/lib/motion";

export type MistPhase = "idle" | "entering" | "leaving";

interface DreamMistTransitionProps {
  phase: MistPhase;
  targetRoute: string;
}

const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

// Soft, unhurried right-to-left billowing fBm mist swipe shader
const FRAG_SRC = `
precision highp float;
varying vec2 vUv;

uniform float uProgress;
uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uShadowColor;
uniform vec3 uAccentColor;
uniform vec3 uHighlightColor;
uniform float uBias;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.43);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += amp * valueNoise(p);
    p = rot * p * 2.02 + vec2(2.1, 6.7);
    amp *= 0.5;
  }
  return v;
}

float cloudField(vec2 uv, float t, float bias) {
  vec2 q = vec2(
    fbm(uv * 1.65 + vec2(t * 0.38, -t * 0.16)),
    fbm(uv * 1.85 + vec2(-t * 0.22, t * 0.3 + 4.1))
  );
  vec2 r = vec2(
    fbm(uv * 2.1 + 1.2 * q + vec2(bias, t * 0.18)),
    fbm(uv * 2.2 + 1.15 * q + vec2(-bias * 0.5, -t * 0.14))
  );
  return fbm(uv * 1.85 + 1.1 * r);
}

void main() {
  vec2 aspect = vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
  vec2 uv = (vUv - 0.5) * aspect;
  float t = uTime;

  float c0 = cloudField(uv, t, uBias);
  float cTop = cloudField(uv + vec2(0.03, 0.045), t, uBias);
  float ridge = clamp((c0 - cTop) * 3.2 + 0.5, 0.0, 1.0);

  // Strict Right -> Left swipe wave (rtl = 0 on right edge, 1 on left edge) with gentle wispy organic curl
  float rtl = 1.0 - vUv.x;
  float wave = rtl + (c0 - 0.5) * 0.56 + (vUv.y - 0.5) * 0.12;

  float enterF = clamp(uProgress * 2.0, 0.0, 1.0);
  float leaveF = clamp((uProgress - 0.5) * 2.0, 0.0, 1.0);

  // Wide feathering (0.68..0.72 span) ensures mist glides smoothly without harsh cutoff
  float threshEnter = mix(-0.38, 1.38, enterF * enterF * (3.0 - 2.0 * enterF));
  float threshLeave = mix(-0.42, 1.42, leaveF * leaveF * (3.0 - 2.0 * leaveF));

  float alpha = 0.0;
  float crest = 0.0;

  if (uProgress <= 0.5) {
    // Entering from Right (wave=0) moving Left (wave=1): pixels with wave < threshEnter are covered
    alpha = 1.0 - smoothstep(threshEnter - 0.42, threshEnter + 0.26, wave);
    crest = smoothstep(threshEnter - 0.45, threshEnter - 0.08, wave)
          * (1.0 - smoothstep(threshEnter - 0.04, threshEnter + 0.28, wave));
  } else {
    // Dispersing continuously from Right -> Left: pixels with wave > threshLeave stay veiled while trailing mist parts
    alpha = smoothstep(threshLeave - 0.28, threshLeave + 0.42, wave);
    crest = smoothstep(threshLeave - 0.30, threshLeave + 0.04, wave)
          * (1.0 - smoothstep(threshLeave + 0.08, threshLeave + 0.44, wave));
  }

  // Zero-flash, low-luminance right-to-left feather envelope (fully dissolved to 0 before idle)
  float envelope = smoothstep(0.0, 0.16, uProgress) * (1.0 - smoothstep(0.68, 0.94, uProgress));
  alpha *= envelope;

  // Calm matte twilight-ink shading (strictly dark low-glare tones, zero bright flashes or strobes)
  vec3 valleyInk = vec3(0.025, 0.030, 0.055);
  vec3 ridgeSlate = mix(vec3(0.055, 0.065, 0.105), uAccentColor * 0.16, 0.35);
  vec3 calmVeil = mix(valleyInk, ridgeSlate, clamp(c0 * 0.65 + ridge * 0.25 + crest * 0.15, 0.0, 1.0));

  gl_FragColor = vec4(calmVeil, clamp(alpha * 0.92, 0.0, 0.92));
}
`;

function hslToRgbNorm(h: number, s: number, l: number): [number, number, number] {
  const sNorm = Math.max(0, Math.min(1, s / 100));
  const lNorm = Math.max(0, Math.min(1, l / 100));
  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lNorm - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (h < 60) {
    r = c; g = x; b = 0;
  } else if (h < 120) {
    r = x; g = c; b = 0;
  } else if (h < 180) {
    r = 0; g = c; b = x;
  } else if (h < 240) {
    r = 0; g = x; b = c;
  } else if (h < 300) {
    r = x; g = 0; b = c;
  } else {
    r = c; g = 0; b = x;
  }
  return [r + m, g + m, b + m];
}

export function DreamMistTransition({ phase, targetRoute }: DreamMistTransitionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const phaseRef = useRef<MistPhase>("idle");
  const phaseStartRef = useRef<number>(0);
  const startProgressRef = useRef<number>(0);

  const { skin } = useSkin();
  const { tier, prefersReducedMotion } = useDeviceCapabilities();
  const isActive = !prefersReducedMotion && tier !== "reduced" && phase !== "idle";

  const skinRef = useRef(skin);
  skinRef.current = skin;
  const targetRouteRef = useRef(targetRoute);
  targetRouteRef.current = targetRoute;
  const tierRef = useRef(tier);
  tierRef.current = tier;

  useEffect(() => {
    phaseRef.current = phase;
    phaseStartRef.current = performance.now();
    if (phase === "entering") {
      startProgressRef.current = 0.02;
      progressRef.current = 0.02;
    } else if (phase === "leaving") {
      const clampedStart = Math.max(0.46, Math.min(0.54, progressRef.current || 0.5));
      startProgressRef.current = clampedStart;
      progressRef.current = clampedStart;
    } else {
      startProgressRef.current = 0;
      progressRef.current = 0;
    }
  }, [phase]);

  useEffect(() => {
    if (!isActive) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vert = compile(gl.VERTEX_SHADER, VERT_SRC);
    const frag = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vert || !frag) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const uProgress = gl.getUniformLocation(program, "uProgress");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uResolution = gl.getUniformLocation(program, "uResolution");
    const uShadowColor = gl.getUniformLocation(program, "uShadowColor");
    const uAccentColor = gl.getUniformLocation(program, "uAccentColor");
    const uHighlightColor = gl.getUniformLocation(program, "uHighlightColor");
    const uBias = gl.getUniformLocation(program, "uBias");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const enterDuration = tierRef.current === "desktop" ? 450 : 280;
    const leaveDuration = tierRef.current === "desktop" ? 680 : 420;

    let rafId = 0;
    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      const curPhase = phaseRef.current;
      if (curPhase === "idle") return;

      const curSkin = skinRef.current;
      const curRoute = targetRouteRef.current;
      const elapsed = Math.max(0, now - phaseStartRef.current);
      if (curPhase === "entering") {
        const t = Math.min(1, elapsed / enterDuration);
        // Smooth sine ease so motion accelerates gently rather than snapping
        const eased = 0.5 - 0.5 * Math.cos(Math.PI * t);
        progressRef.current = startProgressRef.current + (0.5 - startProgressRef.current) * eased;
      } else {
        const t = Math.min(1, elapsed / leaveDuration);
        const eased = 1 - Math.pow(1 - t, 2.0);
        progressRef.current = startProgressRef.current + (1.0 - startProgressRef.current) * eased;
      }

      const accent = hslToRgbNorm(curSkin.palette.accent.h, curSkin.palette.accent.s, curSkin.palette.accent.l);
      const highlight = hslToRgbNorm(curSkin.palette.highlight.h, curSkin.palette.highlight.s, curSkin.palette.highlight.l);
      const routeSeed =
        curRoute.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % 19;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.uniform1f(uProgress, progressRef.current);
      gl.uniform1f(uTime, elapsed * 0.0012);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform3f(uShadowColor, 0.065, 0.075, 0.145);
      gl.uniform3f(uAccentColor, accent[0], accent[1], accent[2]);
      gl.uniform3f(uHighlightColor, highlight[0], highlight[1], highlight[2]);
      gl.uniform1f(uBias, routeSeed * 0.41);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      if (buf) gl.deleteBuffer(buf);
    };
  }, [isActive]);

  if (!isActive) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[55] overflow-hidden"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
