"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { TeamMember } from "@/data/team";

interface TeamSpiralCanvasProps {
  members: TeamMember[];
  progressRef: React.MutableRefObject<number>;
  onSelectMember: (member: TeamMember) => void;
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Generates a razor-sharp 540x700 CanvasTexture for each team card:
 * clean rounded border, empty architectural portrait frame ready for photos,
 * student name, role, and crisp LinkedIn & GitHub badges.
 */
function buildMemberCardTexture(
  member: TeamMember,
  idx: number
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 540;
  canvas.height = 700;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const isCrimsonVariant = idx % 5 === 2;
    const isInkVariant = idx % 4 === 1;

    // Card Surface
    const bg = isCrimsonVariant
      ? "#b92b15"
      : isInkVariant
        ? "#14161f"
        : "#fcfaf5";
    const fg = isCrimsonVariant || isInkVariant ? "#fcf6ea" : "#111217";
    const muted =
      isCrimsonVariant || isInkVariant
        ? "rgba(252, 246, 234, 0.72)"
        : "rgba(17, 18, 23, 0.62)";
    const slotBg =
      isCrimsonVariant
        ? "#8c1e0d"
        : isInkVariant
          ? "#1d2130"
          : "#ebe6dc";
    const borderCol =
      isCrimsonVariant || isInkVariant
        ? "rgba(252, 246, 234, 0.22)"
        : "rgba(17, 18, 23, 0.14)";

    // Rounded background rect
    const r = 28;
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(0, 0, canvas.width, canvas.height, r);
    ctx.fill();

    // Border stroke
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(2, 2, canvas.width - 4, canvas.height - 4, r - 2);
    ctx.stroke();

    // Top metadata pill
    ctx.fillStyle = muted;
    ctx.font = "600 17px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(`0${idx + 1}`.slice(-2) + ` · ${(member.department ?? member.group).toUpperCase()}`, 32, 48);

    // Empty Studio Portrait Slot (waiting for photo later)
    const sx = 32;
    const sy = 72;
    const sw = canvas.width - 64;
    const sh = 420;
    ctx.fillStyle = slotBg;
    ctx.beginPath();
    ctx.roundRect(sx, sy, sw, sh, 18);
    ctx.fill();

    // Subtle viewfinder crop brackets + crosshair inside empty photo slot
    ctx.strokeStyle = isCrimsonVariant || isInkVariant ? "rgba(252, 246, 234, 0.24)" : "rgba(17, 18, 23, 0.18)";
    ctx.lineWidth = 2;
    const cx = sx + sw / 2;
    const cy = sy + sh / 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 46, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 64, cy);
    ctx.lineTo(cx - 24, cy);
    ctx.moveTo(cx + 24, cy);
    ctx.lineTo(cx + 64, cy);
    ctx.moveTo(cx, cy - 64);
    ctx.lineTo(cx, cy - 24);
    ctx.moveTo(cx, cy + 24);
    ctx.lineTo(cx, cy + 64);
    ctx.stroke();

    // Corner brackets
    const bLen = 18;
    const inset = 18;
    ctx.beginPath();
    // TL
    ctx.moveTo(sx + inset, sy + inset + bLen);
    ctx.lineTo(sx + inset, sy + inset);
    ctx.lineTo(sx + inset + bLen, sy + inset);
    // TR
    ctx.moveTo(sx + sw - inset - bLen, sy + inset);
    ctx.lineTo(sx + sw - inset, sy + inset);
    ctx.lineTo(sx + sw - inset, sy + inset + bLen);
    // BL
    ctx.moveTo(sx + inset, sy + sh - inset - bLen);
    ctx.lineTo(sx + inset, sy + sh - inset);
    ctx.lineTo(sx + inset + bLen, sy + sh - inset);
    // BR
    ctx.moveTo(sx + sw - inset - bLen, sy + sh - inset);
    ctx.lineTo(sx + sw - inset, sy + sh - inset);
    ctx.lineTo(sx + sw - inset, sy + sh - inset - bLen);
    ctx.stroke();

    ctx.fillStyle = muted;
    ctx.textAlign = "center";
    ctx.font = "600 15px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText("PORTRAIT READY · CLICK TO VIEW", cx, cy + 84);
    ctx.textAlign = "left";

    // Student Name
    ctx.fillStyle = fg;
    ctx.font = "700 32px system-ui, -apple-system, sans-serif";
    ctx.fillText(member.name, 32, 545, canvas.width - 64);

    // Role
    ctx.fillStyle = muted;
    ctx.font = "500 20px system-ui, -apple-system, sans-serif";
    ctx.fillText(member.role, 32, 580, canvas.width - 64);

    // Divider line
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(32, 608);
    ctx.lineTo(canvas.width - 32, 608);
    ctx.stroke();

    // LinkedIn & GitHub visual chips at card bottom
    ctx.fillStyle = isCrimsonVariant || isInkVariant ? "rgba(252,246,234,0.12)" : "rgba(17,18,23,0.08)";
    ctx.beginPath();
    ctx.roundRect(32, 626, 128, 42, 21);
    ctx.roundRect(172, 626, 122, 42, 21);
    ctx.fill();

    ctx.fillStyle = fg;
    ctx.font = "700 17px system-ui, -apple-system, sans-serif";
    ctx.fillText("in · LinkedIn", 48, 653);
    ctx.fillText("gh · GitHub", 188, 653);

    // Expand prompt right
    ctx.fillStyle = isCrimsonVariant ? "#f5b841" : "#d9381e";
    ctx.textAlign = "right";
    ctx.font = "700 16px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText("EXPAND ↗", canvas.width - 34, 653);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function TeamSpiralCanvas({
  members,
  progressRef,
  onSelectMember,
}: TeamSpiralCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelectMember);
  onSelectRef.current = onSelectMember;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let rafId = 0;
    let disposed = false;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      44,
      Math.max(host.clientWidth, 1) / Math.max(host.clientHeight, 1),
      0.1,
      80
    );
    camera.position.set(0, 0, 12.2);

    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff7ec, 0.85);
    keyLight.position.set(6, 9, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffece0, 0.45);
    rimLight.position.set(-7, -4, 6);
    scene.add(rimLight);

    // Master group for wall/tilt rotation at stages 4 -> 5
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    const cardW = 1.68;
    const cardH = 2.18;
    const geom = new THREE.PlaneGeometry(cardW, cardH, 6, 6);
    const backGeom = new THREE.PlaneGeometry(cardW, cardH, 1, 1);

    interface CardNode {
      group: THREE.Group;
      mesh: THREE.Mesh;
      member: TeamMember;
      texture: THREE.CanvasTexture;
      scatterPos: THREE.Vector3;
      scatterRot: THREE.Euler;
      seed: number;
    }

    const cards: CardNode[] = members.map((member, idx) => {
      const cardHolder = new THREE.Group();
      const texture = buildMemberCardTexture(member, idx);
      const mat = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.42,
        metalness: 0.04,
        side: THREE.FrontSide,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.userData = { memberIndex: idx };
      cardHolder.add(mesh);

      const backMat = new THREE.MeshStandardMaterial({
        color: idx % 5 === 2 ? 0x8c1e0d : idx % 4 === 1 ? 0x11131c : 0xe4dfd5,
        roughness: 0.6,
        side: THREE.FrontSide,
      });
      const backMesh = new THREE.Mesh(backGeom, backMat);
      backMesh.rotation.y = Math.PI;
      backMesh.position.z = -0.004;
      backMesh.userData = { memberIndex: idx };
      cardHolder.add(backMesh);

      masterGroup.add(cardHolder);

      // Deterministic sculptural scatter layout mirroring premotio hero spread
      const angle = (idx / Math.max(members.length, 1)) * Math.PI * 2;
      const ringRadius = 3.1 + (idx % 3) * 1.45;
      const sx = Math.cos(angle + idx * 0.4) * ringRadius * 1.35;
      const sy = Math.sin(angle * 1.3 + idx) * 2.55;
      const sz = -2.2 + ((idx % 4) - 1.5) * 1.25;

      return {
        group: cardHolder,
        mesh,
        member,
        texture,
        scatterPos: new THREE.Vector3(sx, sy, sz),
        scatterRot: new THREE.Euler(
          Math.sin(idx * 1.7) * 0.45,
          Math.cos(idx * 1.3) * 0.55,
          Math.sin(idx * 0.9) * 0.35
        ),
        seed: idx * 0.85,
      };
    });

    // Pointer + Raycasting state
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let hoveredMesh: THREE.Mesh | null = null;
    let pointerDownPos = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
      pointer.tx = nx;
      pointer.ty = ny;

      pointerNdc.set(nx, ny);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(
        cards.map((c) => c.mesh),
        false
      );
      hoveredMesh = hits.length > 0 ? (hits[0].object as THREE.Mesh) : null;
      host.style.cursor = hoveredMesh ? "pointer" : "default";
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moved > 10) return;
      const rect = host.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(
        cards.map((c) => c.mesh),
        false
      );
      if (hits.length > 0) {
        const hitIdx = hits[0].object.userData.memberIndex as number;
        const m = members[hitIdx];
        if (m) onSelectRef.current(m);
      }
    };

    const onResize = () => {
      if (!host || disposed) return;
      const w = Math.max(host.clientWidth, 1);
      const h = Math.max(host.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerdown", onPointerDown);
    host.addEventListener("pointerup", onPointerUp);
    window.addEventListener("resize", onResize);

    let smoothP = progressRef.current;
    const startTime = performance.now();

    const animate = (now: number) => {
      if (disposed) return;
      const t = (now - startTime) * 0.001;

      smoothP = lerp(smoothP, progressRef.current, 0.11);
      pointer.x = lerp(pointer.x, pointer.tx, 0.08);
      pointer.y = lerp(pointer.y, pointer.ty, 0.08);

      const p = clamp01(smoothP);

      // Phase weights matching premotio video + straighten finale
      const wCyl = smoothstep(0.10, 0.28, p) * (1 - smoothstep(0.36, 0.50, p));
      const wHelix = smoothstep(0.34, 0.48, p) * (1 - smoothstep(0.55, 0.68, p));
      const wWall = smoothstep(0.54, 0.70, p);
      const wStraighten = smoothstep(0.76, 0.94, p);

      // Master group tilts cleanly into Premotio left angled grid at Stage 4, then straightens centered at Stage 5
      const tiltGroupFactor = wWall * (1 - wStraighten);
      masterGroup.position.x = lerp(0, -2.65 * tiltGroupFactor, wWall);
      masterGroup.position.y = lerp(0, -0.22, wStraighten);
      masterGroup.rotation.y = 0.44 * tiltGroupFactor;
      masterGroup.rotation.x = -0.22 * tiltGroupFactor;
      masterGroup.rotation.z = 0.11 * tiltGroupFactor;

      camera.position.x = pointer.x * 0.35 * (1 - wStraighten * 0.6);
      camera.position.y = pointer.y * 0.25 * (1 - wStraighten * 0.6);
      camera.position.z = lerp(lerp(12.2, 13.6, tiltGroupFactor), 14.9, wStraighten);
      camera.lookAt(0, 0, 0);

      const n = cards.length;
      const cols = 4;

      cards.forEach((node, idx) => {
        const { group, mesh, scatterPos, scatterRot, seed } = node;

        // 1. Scatter + gentle idle tumble
        const sX = scatterPos.x + Math.sin(t * 0.65 + seed) * 0.18;
        const sY = scatterPos.y + Math.cos(t * 0.55 + seed) * 0.2;
        const sZ = scatterPos.z;

        // 2. Tight Cylindrical Stack / Turbine Wheel (00:04 - 00:05)
        const cylAngle = (idx / n) * Math.PI * 2 + p * 6.5 + t * 0.18;
        const cylRadius = 2.75;
        const cX = Math.sin(cylAngle) * cylRadius;
        const cY = Math.cos(cylAngle * 2) * 0.08;
        const cZ = Math.cos(cylAngle) * cylRadius - 0.8;

        // 3. Ascending Spiral Helix Swirl (00:06 - 00:08)
        const helixU = idx / Math.max(n - 1, 1);
        const helixTheta = helixU * Math.PI * 3.1 - p * 4.8;
        const helixRad = 1.9 + helixU * 2.5;
        const hX = Math.sin(helixTheta) * helixRad - (1 - helixU) * 1.1;
        const hY = (helixU - 0.5) * 4.8;
        const hZ = Math.cos(helixTheta) * helixRad - 2.0;

        // 4 & 5. 4x4 Wall Grid (tight angled at Stage 4 -> clean spaced straight grid at Stage 5)
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const wallSpaceX = lerp(1.86, 2.15, wStraighten);
        const wallSpaceY = lerp(2.36, 2.38, wStraighten);
        const wX = (col - 1.5) * wallSpaceX;
        const wY = (1.5 - row) * wallSpaceY;
        const wZ = 0;

        // Progressive interpolation across states
        let tx = lerp(sX, cX, wCyl);
        let ty = lerp(sY, cY, wCyl);
        let tz = lerp(sZ, cZ, wCyl);

        tx = lerp(tx, hX, wHelix);
        ty = lerp(ty, hY, wHelix);
        tz = lerp(tz, hZ, wHelix);

        tx = lerp(tx, wX, wWall);
        ty = lerp(ty, wY, wWall);
        tz = lerp(tz, wZ, wWall);

        group.position.set(tx, ty, tz);

        // Card rotations matching stage geometry -> 0 when laid on wall/straight
        const rx = lerp(
          lerp(scatterRot.x + Math.sin(t * 0.4 + seed) * 0.08, 0, wCyl),
          0,
          Math.max(wHelix, wWall)
        );
        const ry = lerp(
          lerp(scatterRot.y + Math.cos(t * 0.35 + seed) * 0.1, cylAngle, wCyl),
          lerp(helixTheta, 0, wWall),
          Math.max(wHelix, wWall)
        );
        const rz = lerp(scatterRot.z, 0, clamp01(wCyl + wHelix + wWall));

        group.rotation.set(rx, ry, rz);

        // Subtle hover pop when clickable
        const isHover = hoveredMesh === mesh;
        const baseScale = lerp(0.92, 0.96, wStraighten);
        group.scale.setScalar(isHover ? baseScale * 1.07 : baseScale);
      });

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerdown", onPointerDown);
      host.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      geom.dispose();
      backGeom.dispose();
      cards.forEach((c) => {
        c.texture.dispose();
        c.group.children.forEach((child) => {
          const m = (child as THREE.Mesh).material as THREE.MeshStandardMaterial;
          m.dispose();
        });
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [members, progressRef]);

  return <div ref={hostRef} className="relative h-full w-full" />;
}
