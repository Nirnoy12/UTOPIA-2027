"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useDeviceCapabilities } from "@/lib/motion";

export interface ShatterTransitionRequest {
  id: number;
  fromRoute: string;
  toRoute: string;
  active: boolean;
}

const ROUTE_ARTWORK: Record<string, string> = {
  "/": "/images/art/hero-courtyard.jpg",
  "/about": "/images/art/gallery-theatre.jpg",
  "/sponsors": "/images/art/sponsor-stage.jpg",
  "/events": "/images/art/dance-nritya.jpg",
  "/schedule": "/images/art/music-alaap.jpg",
  "/gallery": "/images/art/gallery-crowd.jpg",
  "/team": "/images/art/fashion-vastra.jpg",
  "/contact": "/images/art/baithak-dusk.jpg",
};

function getArtworkForRoute(route: string): string {
  const clean = route.split("?")[0].split("#")[0] || "/";
  if (ROUTE_ARTWORK[clean]) return ROUTE_ARTWORK[clean];
  if (clean.startsWith("/events")) return "/images/art/dance-nritya.jpg";
  return "/images/art/gallery-craft.jpg";
}

const SHATTER_VERT = `
uniform float uTime;

attribute vec2 aAnimation;
attribute vec3 aStartPosition;
attribute vec3 aControl0;
attribute vec3 aControl1;
attribute vec3 aEndPosition;

varying vec2 vUv;
varying float vVisible;

vec3 cubicBezier(vec3 p0, vec3 c0, vec3 c1, vec3 p1, float t) {
  float tn = 1.0 - t;
  return tn * tn * tn * p0
       + 3.0 * tn * tn * t * c0
       + 3.0 * tn * t * t * c1
       + t * t * t * p1;
}

float easeInOutCubic(float t) {
  return t < 0.5
    ? 4.0 * t * t * t
    : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
}

void main() {
  vUv = uv;
  float tDelay = aAnimation.x;
  float tDuration = max(0.001, aAnimation.y);
  float tTime = clamp(uTime - tDelay, 0.0, tDuration);
  float tProgress = easeInOutCubic(tTime / tDuration);

  vec3 transformed = position;
  #ifdef PHASE_IN
    transformed *= tProgress;
    vVisible = step(0.001, tProgress);
  #else
    transformed *= (1.0 - tProgress);
    vVisible = step(0.001, 1.0 - tProgress);
  #endif

  transformed += cubicBezier(aStartPosition, aControl0, aControl1, aEndPosition, tProgress);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
}
`;

const SHATTER_FRAG = `
precision highp float;
uniform sampler2D uMap;
uniform float uHasMap;
uniform float uOpacity;
uniform vec3 uFallbackTint;

varying vec2 vUv;
varying float vVisible;

void main() {
  if (vVisible < 0.5) discard;
  vec4 tex = uHasMap > 0.5
    ? texture2D(uMap, vUv)
    : vec4(uFallbackTint, 1.0);
  gl_FragColor = vec4(tex.rgb, tex.a * uOpacity);
}
`;

function randFloat(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function randFloatSpread(range: number) {
  return range * (0.5 - Math.random());
}

function mapLinear(x: number, a1: number, a2: number, b1: number, b2: number) {
  return b1 + ((x - a1) * (b2 - b1)) / (a2 - a1);
}

function buildSlideMesh(
  width: number,
  height: number,
  segX: number,
  segY: number,
  phase: "in" | "out",
  fallbackHex: number
) {
  // Build non-indexed plane triangles matching BAS separateFaces + centroid local space
  const geometry = new THREE.PlaneGeometry(width, height, segX, segY).toNonIndexed();
  const posAttr = geometry.getAttribute("position") as THREE.BufferAttribute;
  const vertCount = posAttr.count;
  const faceCount = Math.floor(vertCount / 3);

  const aAnimation = new Float32Array(vertCount * 2);
  const aStartPosition = new Float32Array(vertCount * 3);
  const aControl0 = new Float32Array(vertCount * 3);
  const aControl1 = new Float32Array(vertCount * 3);
  const aEndPosition = new Float32Array(vertCount * 3);

  const minDuration = 0.42;
  const maxDuration = 0.72;
  const maxDelayX = 0.46;
  const maxDelayY = 0.09;
  const stretch = 0.08;
  const totalDuration = maxDuration + maxDelayX + maxDelayY + stretch;

  const centroid = new THREE.Vector3();
  const startPos = new THREE.Vector3();
  const c0 = new THREE.Vector3();
  const c1 = new THREE.Vector3();
  const endPos = new THREE.Vector3();

  for (let f = 0; f < faceCount; f += 1) {
    const i0 = f * 3;
    const i1 = i0 + 1;
    const i2 = i0 + 2;

    const x0 = posAttr.getX(i0);
    const y0 = posAttr.getY(i0);
    const z0 = posAttr.getZ(i0);

    const x1 = posAttr.getX(i1);
    const y1 = posAttr.getY(i1);
    const z1 = posAttr.getZ(i1);

    const x2 = posAttr.getX(i2);
    const y2 = posAttr.getY(i2);
    const z2 = posAttr.getZ(i2);

    centroid.set((x0 + x1 + x2) / 3, (y0 + y1 + y2) / 3, (z0 + z1 + z2) / 3);

    // Offset triangle vertices relative to centroid so vertices scale around face center
    posAttr.setXYZ(i0, x0 - centroid.x, y0 - centroid.y, z0 - centroid.z);
    posAttr.setXYZ(i1, x1 - centroid.x, y1 - centroid.y, z1 - centroid.z);
    posAttr.setXYZ(i2, x2 - centroid.x, y2 - centroid.y, z2 - centroid.z);

    const duration = randFloat(minDuration, maxDuration);
    const delayX = mapLinear(centroid.x, -width * 0.5, width * 0.5, 0.0, maxDelayX);
    const delayY =
      phase === "in"
        ? mapLinear(Math.abs(centroid.y), 0, height * 0.5, 0.0, maxDelayY)
        : mapLinear(Math.abs(centroid.y), 0, height * 0.5, maxDelayY, 0.0);

    const animDelay = delayX + delayY + Math.random() * stretch * duration;

    const signY = Math.sign(centroid.y) || 1;
    const cp0x = randFloat(0.1, 0.3) * 50;
    const cp0y = signY * randFloat(0.1, 0.3) * 70;
    const cp0z = randFloatSpread(20);

    const cp1x = randFloat(0.3, 0.6) * 50;
    const cp1y = -signY * randFloat(0.3, 0.6) * 70;
    const cp1z = randFloatSpread(20);

    startPos.copy(centroid);
    endPos.copy(centroid);

    if (phase === "in") {
      c0.set(centroid.x - cp0x, centroid.y - cp0y, centroid.z - cp0z);
      c1.set(centroid.x - cp1x, centroid.y - cp1y, centroid.z - cp1z);
    } else {
      c0.set(centroid.x + cp0x, centroid.y + cp0y, centroid.z + cp0z);
      c1.set(centroid.x + cp1x, centroid.y + cp1y, centroid.z + cp1z);
    }

    for (let k = 0; k < 3; k += 1) {
      const vIdx = i0 + k;
      aAnimation[vIdx * 2] = animDelay;
      aAnimation[vIdx * 2 + 1] = duration;

      aStartPosition[vIdx * 3] = startPos.x;
      aStartPosition[vIdx * 3 + 1] = startPos.y;
      aStartPosition[vIdx * 3 + 2] = startPos.z;

      aControl0[vIdx * 3] = c0.x;
      aControl0[vIdx * 3 + 1] = c0.y;
      aControl0[vIdx * 3 + 2] = c0.z;

      aControl1[vIdx * 3] = c1.x;
      aControl1[vIdx * 3 + 1] = c1.y;
      aControl1[vIdx * 3 + 2] = c1.z;

      aEndPosition[vIdx * 3] = endPos.x;
      aEndPosition[vIdx * 3 + 1] = endPos.y;
      aEndPosition[vIdx * 3 + 2] = endPos.z;
    }
  }

  geometry.setAttribute("aAnimation", new THREE.BufferAttribute(aAnimation, 2));
  geometry.setAttribute("aStartPosition", new THREE.BufferAttribute(aStartPosition, 3));
  geometry.setAttribute("aControl0", new THREE.BufferAttribute(aControl0, 3));
  geometry.setAttribute("aControl1", new THREE.BufferAttribute(aControl1, 3));
  geometry.setAttribute("aEndPosition", new THREE.BufferAttribute(aEndPosition, 3));

  const material = new THREE.ShaderMaterial({
    vertexShader: SHATTER_VERT,
    fragmentShader: SHATTER_FRAG,
    defines: phase === "in" ? { PHASE_IN: 1 } : {},
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: true,
    uniforms: {
      uTime: { value: 0 },
      uMap: { value: null },
      uHasMap: { value: 0 },
      uOpacity: { value: 1 },
      uFallbackTint: { value: new THREE.Color(fallbackHex) },
    },
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;

  return { mesh, geometry, material, totalDuration };
}

/**
 * Three.js Cubic-Bezier Triangle Shatter route transition replicating the user's
 * THREERoot / BAS Slide('out') + Slide('in') animation between routes.
 */
export function ShatterPageTransition({
  request,
}: {
  request: ShatterTransitionRequest;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textureCacheRef = useRef<Map<string, THREE.Texture>>(new Map());
  const { tier, prefersReducedMotion } = useDeviceCapabilities();

  const shouldRender = request.active && !prefersReducedMotion && tier !== "reduced";

  // Pre-warm route festival textures lazily once on capable devices for 0ms start delay
  useEffect(() => {
    if (prefersReducedMotion || tier === "reduced") return;
    const loader = new THREE.TextureLoader();
    const cache = textureCacheRef.current;

    const uniqueUrls = Array.from(new Set(Object.values(ROUTE_ARTWORK)));
    for (const url of uniqueUrls) {
      if (cache.has(url)) continue;
      const tex = loader.load(url);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      cache.set(url, tex);
    }
  }, [prefersReducedMotion, tier]);

  useEffect(() => {
    if (!shouldRender) return;
    const container = containerRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: (window.devicePixelRatio || 1) === 1,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(
      72,
      window.innerWidth / Math.max(1, window.innerHeight),
      1,
      1000
    );
    camera.position.set(0, 0, 56);

    const scene = new THREE.Scene();

    const segX = tier === "desktop" ? 84 : 42;
    const segY = tier === "desktop" ? 50 : 25;
    const slideOut = buildSlideMesh(104, 62, segX, segY, "out", 0x161822);
    const slideIn = buildSlideMesh(104, 62, segX, segY, "in", 0xc84b26);

    const outSrc = getArtworkForRoute(request.fromRoute);
    const inSrc = getArtworkForRoute(request.toRoute);

    const loader = new THREE.TextureLoader();
    const bindTexture = (
      url: string,
      mat: THREE.ShaderMaterial
    ) => {
      const cached = textureCacheRef.current.get(url);
      if (cached && cached.image) {
        mat.uniforms.uMap.value = cached;
        mat.uniforms.uHasMap.value = 1;
        return;
      }
      loader.load(url, (tex) => {
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        textureCacheRef.current.set(url, tex);
        mat.uniforms.uMap.value = tex;
        mat.uniforms.uHasMap.value = 1;
      });
    };

    bindTexture(outSrc, slideOut.material);
    bindTexture(inSrc, slideIn.material);

    scene.add(slideOut.mesh);
    scene.add(slideIn.mesh);

    const onResize = () => {
      camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize, { passive: true });

    const totalDur = Math.max(slideOut.totalDuration, slideIn.totalDuration);
    const playDurationMs = 1120;
    const startTime = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const elapsed = now - startTime;
      const p = Math.min(1, elapsed / playDurationMs);
      const uTime = p * totalDur;

      // Soft envelope fade-in & fade-out at start/end so backdrop clears without snapping
      const inEnv = Math.min(1, elapsed / 110);
      const outEnv = p > 0.82 ? Math.max(0, 1 - (p - 0.82) / 0.18) : 1;
      const alpha = inEnv * outEnv;

      slideOut.material.uniforms.uTime.value = uTime;
      slideOut.material.uniforms.uOpacity.value = alpha;
      slideIn.material.uniforms.uTime.value = uTime;
      slideIn.material.uniforms.uOpacity.value = alpha;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      scene.remove(slideOut.mesh, slideIn.mesh);
      slideOut.geometry.dispose();
      slideOut.material.dispose();
      slideIn.geometry.dispose();
      slideIn.material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [shouldRender, request.id, request.fromRoute, request.toRoute, tier]);

  if (!shouldRender) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
      style={{
        backgroundImage: "radial-gradient(circle at center, rgba(44, 46, 56, 0.85), rgba(14, 15, 20, 0.94))",
      }}
    >
      <div ref={containerRef} className="h-full w-full" />
    </div>
  );
}
