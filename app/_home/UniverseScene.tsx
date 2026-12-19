"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useSkin } from "@/components/MotionSystem";
import { canCreateWebGLContext, markWebGLUnavailable } from "@/lib/motion";

const STAGE_TEXTURES = [
  "/images/drive/dance-classical.webp",
  "/images/drive/fashion-runway.webp",
  "/images/drive/singing-vocalist.webp",
  "/images/drive/dance-folk.webp",
  "/images/drive/fashion-finale.webp",
  "/images/drive/singing-flute-mckvie.webp",
  "/images/drive/dance-amber.webp",
  "/images/drive/fashion-crimson.webp",
  "/images/drive/cooking-platter.webp",
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function hslToThreeColor(h: number, s: number, l: number) {
  const c = new THREE.Color();
  c.setHSL(h / 360, s / 100, l / 100);
  return c;
}

const WATER_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const WATER_FRAGMENT = /* glsl */ `
  precision mediump float;
  uniform float uTime;
  uniform vec3 uAccent;
  uniform vec3 uHighlight;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv - 0.5;
    float dist = length(uv * vec2(1.4, 1.0));
    float ripple1 = sin(uv.x * 28.0 + uTime * 1.1) * cos(uv.y * 20.0 - uTime * 0.85);
    float ripple2 = sin((uv.x + uv.y) * 18.0 - uTime * 0.7);
    float sheen = smoothstep(0.35, 0.95, (ripple1 + ripple2) * 0.5 + 0.4);
    float horizonGlow = exp(-dist * 3.1);

    vec3 baseCol = vec3(0.95, 0.89, 0.80);
    vec3 reflectCol = mix(uAccent, uHighlight, sheen) * horizonGlow * 0.48;
    vec3 col = baseCol + reflectCol * (0.35 + 0.65 * sheen);
    float alpha = smoothstep(0.62, 0.08, dist) * 0.28;
    gl_FragColor = vec4(col, alpha);
  }
`;

export function UniverseScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { skin } = useSkin();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!canCreateWebGLContext()) return;

    let rafId = 0;
    let disposed = false;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: "high-performance",
      });
    } catch {
      markWebGLUnavailable();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf6efe2, 0.045);

    const initialWidth = Math.max(container.clientWidth, 1);
    const camera = new THREE.PerspectiveCamera(
      46,
      initialWidth / Math.max(container.clientHeight, 1),
      0.1,
      60
    );
    camera.position.set(0, 0.35, initialWidth < 768 ? 13.5 : 10.5);

    const ambientLight = new THREE.AmbientLight(0xfcf6ea, 0.95);
    scene.add(ambientLight);

    const accentColor = hslToThreeColor(
      skin.palette.accent.h,
      skin.palette.accent.s,
      Math.min(skin.palette.accent.l + 12, 68)
    );
    const highlightColor = hslToThreeColor(
      skin.palette.highlight.h,
      skin.palette.highlight.s,
      skin.palette.highlight.l
    );

    const keyLight = new THREE.PointLight(highlightColor, 2.2, 24);
    keyLight.position.set(4, 4.5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(accentColor, 2.0, 24);
    rimLight.position.set(-5, -1, 5);
    scene.add(rimLight);

    // 1. Floating curved exhibition plates (exact same 9 cards morph across scroll chapters)
    const loader = new THREE.TextureLoader();
    const cardGeom = new THREE.PlaneGeometry(1.75, 2.35, 10, 10);
    // Subtle organic dome curve along X so specular highlights glide across cards
    const posAttr = cardGeom.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      posAttr.setZ(i, -0.09 * vx * vx);
    }
    cardGeom.computeVertexNormals();

    interface CardRecord {
      mesh: THREE.Mesh;
      seed: number;
    }
    const cards: CardRecord[] = [];

    STAGE_TEXTURES.forEach((src, i) => {
      const texture = loader.load(src);
      texture.colorSpace = THREE.SRGBColorSpace;
      const mat = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.38,
        metalness: 0.14,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.92,
      });
      const mesh = new THREE.Mesh(cardGeom, mat);
      scene.add(mesh);
      cards.push({ mesh, seed: i * 1.37 });
    });

    // 2. Monet-inspired shimmering reflective water floor beneath the field
    const waterGeom = new THREE.PlaneGeometry(24, 14, 1, 1);
    const waterMat = new THREE.ShaderMaterial({
      vertexShader: WATER_VERTEX,
      fragmentShader: WATER_FRAGMENT,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uAccent: { value: accentColor },
        uHighlight: { value: highlightColor },
      },
    });
    const waterMesh = new THREE.Mesh(waterGeom, waterMat);
    waterMesh.rotation.x = -Math.PI / 2 + 0.08;
    waterMesh.position.set(0, -3.55, -2.5);
    scene.add(waterMesh);

    // 3. Drifting luminous stage embers / petals
    const particleCount = 120;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 18;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
    }
    const pGeom = new THREE.BufferGeometry();
    pGeom.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: highlightColor,
      size: 0.065,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeom, pMat);
    scene.add(particles);

    // Smooth scroll + pointer state
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let smoothScroll = 0;
    let targetScroll = 0;

    const updateScroll = () => {
      const max = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      targetScroll = clamp01(window.scrollY / max);
    };
    updateScroll();

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.tx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      mouse.ty = -(e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const onResize = () => {
      if (!container || disposed) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.position.z = w < 768 ? 13.5 : 10.5;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onResize);

    const startTime = performance.now();

    const animate = (now: number) => {
      if (disposed) return;
      const t = (now - startTime) * 0.001;

      smoothScroll = lerp(smoothScroll, targetScroll, 0.075);
      mouse.x = lerp(mouse.x, mouse.tx, 0.06);
      mouse.y = lerp(mouse.y, mouse.ty, 0.06);

      waterMat.uniforms.uTime.value = t;

      // Subtle camera rig breathing + pointer drift
      camera.position.x = mouse.x * 0.55;
      camera.position.y = 0.35 + mouse.y * 0.32;
      camera.lookAt(mouse.x * 0.12, 0, -2.5);

      particles.rotation.y = t * 0.03 + smoothScroll * 1.4;
      particles.position.y = Math.sin(t * 0.4) * 0.25;

      // Morph cards smoothly across the 5 vertical chapters
      const p = smoothScroll;
      const ringWeight = clamp01(1 - Math.abs(p - 0.28) / 0.22);
      const helixWeight = clamp01(1 - Math.abs(p - 0.56) / 0.22);
      const ribbonWeight = clamp01(1 - Math.abs(p - 0.78) / 0.16);
      const portalSplitWeight = clamp01((p - 0.85) / 0.15);

      const n = cards.length;

      cards.forEach(({ mesh, seed }, idx) => {
        const angle = (idx / n) * Math.PI * 2 + t * 0.14;

        // State A: Hero scatter halo (framing the central hero stage without occluding center type)
        const scatterRadiusX = idx % 2 === 0 ? 4.4 : 3.2;
        const scatterX = Math.cos(angle * 0.85 + idx) * scatterRadiusX;
        const scatterY = Math.sin(angle * 1.1 + seed) * 2.1 + Math.sin(t * 0.8 + seed) * 0.14;
        const scatterZ = -3.8 - (idx % 3) * 1.1;

        // State B: Cylindrical ring around interactive Rhythm Bench
        const ringAngle = (idx / n) * Math.PI * 2 + t * 0.22;
        const ringX = Math.sin(ringAngle) * 5.2;
        const ringY = Math.cos(ringAngle * 2) * 0.65;
        const ringZ = Math.cos(ringAngle) * 3.4 - 4.2;

        // State C: Ascending helix flanking the Shader Sandbox
        const helixProgress = (idx / n + p * 0.5) % 1;
        const side = idx % 2 === 0 ? -1 : 1;
        const helixX = side * (3.9 + Math.sin(helixProgress * Math.PI) * 1.4);
        const helixY = (idx - n / 2) * 0.72 + Math.sin(t + idx) * 0.15;
        const helixZ = -4.2 - Math.abs(idx - n / 2) * 0.45;

        // State D: Sweeping diagonal mosaic ribbon
        const ribbonX = (idx - (n - 1) / 2) * 1.65;
        const ribbonY = Math.sin(idx * 0.7 + t * 0.6) * 1.15;
        const ribbonZ = -3.6 - Math.abs(idx - (n - 1) / 2) * 0.35;

        // Blend seamlessly
        let tx = scatterX;
        let ty = scatterY;
        let tz = scatterZ;

        tx = lerp(tx, ringX, ringWeight);
        ty = lerp(ty, ringY, ringWeight);
        tz = lerp(tz, ringZ, ringWeight);

        tx = lerp(tx, helixX, helixWeight);
        ty = lerp(ty, helixY, helixWeight);
        tz = lerp(tz, helixZ, helixWeight);

        tx = lerp(tx, ribbonX, ribbonWeight);
        ty = lerp(ty, ribbonY, ribbonWeight);
        tz = lerp(tz, ribbonZ, ribbonWeight);

        // Finale: open outward symmetrically for water-reflected Sponsor Headline
        tx = lerp(tx, (idx % 2 === 0 ? -1 : 1) * (5.6 + idx * 0.35), portalSplitWeight);
        tz = lerp(tz, -6.2 - idx * 0.3, portalSplitWeight);

        mesh.position.set(tx, ty, tz);

        const targetRotY =
          lerp(
            lerp(-tx * 0.12, -ringAngle, ringWeight),
            side * -0.45,
            helixWeight
          ) +
          mouse.x * 0.08;
        const targetRotX = Math.sin(t * 0.55 + seed) * 0.08 + mouse.y * 0.06;
        mesh.rotation.set(targetRotX, targetRotY, Math.sin(seed + t * 0.3) * 0.04);

        const targetScale = lerp(0.86, 0.72, portalSplitWeight);
        mesh.scale.setScalar(targetScale);

        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.opacity = lerp(0.86, 0.38, portalSplitWeight);
      });

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      cardGeom.dispose();
      waterGeom.dispose();
      waterMat.dispose();
      pGeom.dispose();
      pMat.dispose();
      cards.forEach((c) => {
        const m = c.mesh.material as THREE.MeshStandardMaterial;
        m.map?.dispose();
        m.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [skin]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    />
  );
}
