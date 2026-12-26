"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { TeamMember } from "@/data/site";
import { canCreateWebGLContext, markWebGLUnavailable } from "@/lib/motion";

interface TeamSpiralCanvasProps {
  members: TeamMember[];
  progressRef: React.MutableRefObject<number>;
  onSelectMember: (member: TeamMember) => void;
  onContextError?: () => void;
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

// Clean SVG path silhouettes for LinkedIn & GitHub badges painted crisp on each 3D card
const LINKEDIN_PATH =
  "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z";
const GITHUB_PATH =
  "M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10z";

const INSTAGRAM_PATH =
  "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z";

const CARD_BASE_W = 440;
const CARD_BASE_H = 570;
const CARD_CANVAS_W = 880;
const CARD_CANVAS_H = 1140;
const PORTRAIT_SX = 20;
const PORTRAIT_SY = 48;
const PORTRAIT_SW = CARD_BASE_W - 40;
const PORTRAIT_SH = 368;
const PORTRAIT_RADIUS = 14;

function resolveSpiralPortraitUrl(src: string): string {
  if (!src) return "";
  if (src.startsWith("data:") || src.startsWith("blob:") || src.startsWith("/images/team/")) {
    return src;
  }
  return `/_next/image?url=${encodeURIComponent(src)}&w=640&q=75`;
}

function drawCoverPortrait(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement
) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return;

  const scale = Math.max(PORTRAIT_SW / iw, PORTRAIT_SH / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = PORTRAIT_SX + (PORTRAIT_SW - dw) * 0.5;
  // Bias crop toward top (~12% slack) so faces/heads stay centered in portrait frames
  const dy = PORTRAIT_SY + (PORTRAIT_SH - dh) * 0.12;

  ctx.save();
  ctx.scale(CARD_CANVAS_W / CARD_BASE_W, CARD_CANVAS_H / CARD_BASE_H);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.beginPath();
  ctx.roundRect(PORTRAIT_SX, PORTRAIT_SY, PORTRAIT_SW, PORTRAIT_SH, PORTRAIT_RADIUS);
  ctx.clip();
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.strokeStyle = "rgba(24, 17, 15, 0.14)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(PORTRAIT_SX, PORTRAIT_SY, PORTRAIT_SW, PORTRAIT_SH);
  ctx.restore();
}

function buildMemberCardTexture(
  member: TeamMember,
  idx: number,
  maxAnisotropy: number
): {
  texture: THREE.CanvasTexture;
  paintImage: (img: HTMLImageElement) => void;
} {
  const canvas = document.createElement("canvas");
  canvas.width = CARD_CANVAS_W;
  canvas.height = CARD_CANVAS_H;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.save();
    ctx.scale(CARD_CANVAS_W / CARD_BASE_W, CARD_CANVAS_H / CARD_BASE_H);
    const isInkVariant = member.group === "Lead" || idx % 4 === 1;

    const bg = isInkVariant ? "#181312" : "#fffdf8";
    const fg = isInkVariant ? "#FAF1E8" : "#18110f";
    const muted = isInkVariant
      ? "rgba(250, 241, 232, 0.72)"
      : "rgba(24, 17, 15, 0.62)";
    const slotBg = isInkVariant ? "#241b19" : "#ede6db";
    const borderCol = isInkVariant
      ? "rgba(245, 184, 65, 0.28)"
      : "rgba(24, 17, 15, 0.16)";

    ctx.clearRect(0, 0, CARD_BASE_W, CARD_BASE_H);

    // Card frame with crisp rounded mask
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(2, 2, CARD_BASE_W - 4, CARD_BASE_H - 4, 24);
    ctx.fill();

    ctx.strokeStyle = isInkVariant ? "rgba(250, 241, 232, 0.16)" : "rgba(24, 17, 15, 0.22)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(3, 3, CARD_BASE_W - 6, CARD_BASE_H - 6, 23);
    ctx.stroke();

    // Header tag + subtle group accent dot
    ctx.fillStyle = "#d9381e";
    ctx.beginPath();
    ctx.arc(27, 29, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = muted;
    ctx.font = "700 12px ui-monospace, SFMono-Regular, monospace";
    const numStr = String(idx + 1).padStart(2, "0");
    ctx.fillText(`${numStr} · ${member.group.toUpperCase()}`, 37, 33);

    // Studio Portrait Frame
    ctx.fillStyle = slotBg;
    ctx.beginPath();
    ctx.roundRect(PORTRAIT_SX, PORTRAIT_SY, PORTRAIT_SW, PORTRAIT_SH, PORTRAIT_RADIUS);
    ctx.fill();

    // Refined Monogram Crest when member has no uploaded portrait yet
    const cx = PORTRAIT_SX + PORTRAIT_SW / 2;
    const cy = PORTRAIT_SY + PORTRAIT_SH / 2;
    const initials = member.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0])
      .join("")
      .toUpperCase();

    ctx.strokeStyle = isInkVariant
      ? "rgba(245, 184, 65, 0.38)"
      : "rgba(217, 56, 30, 0.28)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy - 12, 52, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = fg;
    ctx.textAlign = "center";
    ctx.font = "800 34px system-ui, -apple-system, sans-serif";
    ctx.fillText(initials, cx, cy);

    ctx.fillStyle = muted;
    ctx.font = "600 11px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(member.image ? "LOADING PORTRAIT..." : member.group.toUpperCase(), cx, cy + 70);
    ctx.textAlign = "left";

    // Student Name
    ctx.fillStyle = fg;
    ctx.font = "700 25px system-ui, -apple-system, sans-serif";
    ctx.fillText(member.name, 22, 454, CARD_BASE_W - 44);

    // Role & Department
    ctx.fillStyle = muted;
    ctx.font = "500 14px system-ui, -apple-system, sans-serif";
    const roleLine = member.department ? `${member.role} · ${member.department}` : member.role;
    ctx.fillText(roleLine, 22, 480, CARD_BASE_W - 44);

    // Rule divider
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(22, 498);
    ctx.lineTo(CARD_BASE_W - 22, 498);
    ctx.stroke();

    // Interactive Bottom Chips: LinkedIn, GitHub & Instagram
    const drawIconBadge = (x: number, y: number, svgPath: string) => {
      ctx.fillStyle = isInkVariant
        ? "rgba(252,246,234,0.14)"
        : "rgba(24,17,15,0.08)";
      ctx.beginPath();
      ctx.arc(x + 19, y + 19, 19, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(x + 7, y + 7);
      ctx.fillStyle = fg;
      try {
        const p2d = new Path2D(svgPath);
        ctx.fill(p2d);
      } catch {
        ctx.fillRect(0, 0, 14, 14);
      }
      ctx.restore();
    };

    const socialBadges = [
      member.linkedin ? LINKEDIN_PATH : null,
      member.github ? GITHUB_PATH : null,
      member.instagram ? INSTAGRAM_PATH : null,
    ].filter((v): v is string => Boolean(v));

    socialBadges.slice(0, 3).forEach((iconPath, bIdx) => {
      drawIconBadge(22 + bIdx * 48, 512, iconPath);
    });

    // Right Fullscreen hint
    ctx.fillStyle = isInkVariant ? "#f5b841" : "#d9381e";
    ctx.textAlign = "right";
    ctx.font = "700 13px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText("VIEW FULL ↗", CARD_BASE_W - 22, 536);
    ctx.textAlign = "left";
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAnisotropy);
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;

  const paintImage = (img: HTMLImageElement) => {
    if (!ctx) return;
    drawCoverPortrait(ctx, img);
    texture.needsUpdate = true;
  };

  return { texture, paintImage };
}

function buildDivisionBannerTexture(
  groupName: string,
  sectionIndex: number,
  count: number
): THREE.CanvasTexture {
  const w = 1400;
  const h = 112;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, w, h);

    // Subtle crisp pill/rule header matching the warm editorial palette
    ctx.fillStyle = "#d9381e";
    ctx.beginPath();
    ctx.roundRect(0, 18, 128, 38, 19);
    ctx.fill();

    ctx.fillStyle = "#fcf6ea";
    ctx.textAlign = "center";
    ctx.font = "700 20px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(`0${sectionIndex} · DIV`, 64, 44);

    ctx.fillStyle = "#18110f";
    ctx.textAlign = "left";
    ctx.font = "800 50px system-ui, -apple-system, sans-serif";
    ctx.fillText(groupName.toUpperCase(), 150, 55);

    ctx.fillStyle = "rgba(24, 17, 15, 0.72)";
    ctx.textAlign = "right";
    ctx.font = "700 22px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(`${String(count).padStart(2, "0")} MEMBERS`, w - 8, 46);

    ctx.strokeStyle = "rgba(24, 17, 15, 0.24)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, h - 10);
    ctx.lineTo(w, h - 10);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
}

export function TeamSpiralCanvas({
  members,
  progressRef,
  onSelectMember,
  onContextError,
}: TeamSpiralCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelectMember);
  onSelectRef.current = onSelectMember;
  const onContextErrorRef = useRef(onContextError);
  onContextErrorRef.current = onContextError;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    if (!canCreateWebGLContext()) {
      onContextErrorRef.current?.();
      return;
    }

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
      onContextErrorRef.current?.();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      44,
      Math.max(host.clientWidth, 1) / Math.max(host.clientHeight, 1),
      0.1,
      90
    );
    camera.position.set(0, 0, 12.6);

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    const cardW = 1.62;
    const cardH = 2.1;
    const geom = new THREE.PlaneGeometry(cardW, cardH, 4, 4);
    const backGeom = new THREE.PlaneGeometry(cardW, cardH, 1, 1);
    const bannerW = 7.32;
    const bannerH = 0.56;
    const bannerGeom = new THREE.PlaneGeometry(bannerW, bannerH, 1, 1);

    interface CardNode {
      group: THREE.Group;
      mesh: THREE.Mesh;
      backMesh: THREE.Mesh;
      member: TeamMember;
      texture: THREE.CanvasTexture;
      scatterPos: THREE.Vector3;
      scatterRot: THREE.Euler;
      seed: number;
      isHeroFeatured: boolean;
      wallCol: number;
      wallRowOffset: number;
    }

    interface DivisionBannerNode {
      mesh: THREE.Mesh;
      mat: THREE.MeshBasicMaterial;
      texture: THREE.CanvasTexture;
      wallRowOffset: number;
    }

    // Build contiguous division sections in member order so each group sits cleanly under its heading
    const cols = 4;
    const sectionRuns: Array<{ groupName: string; indices: number[] }> = [];
    members.forEach((m, i) => {
      const prev = sectionRuns[sectionRuns.length - 1];
      if (prev && prev.groupName === m.group) {
        prev.indices.push(i);
      } else {
        sectionRuns.push({ groupName: m.group, indices: [i] });
      }
    });

    const cardPlacement = new Array<{ col: number; rowOffset: number }>(members.length);
    const rawBanners: Array<{ groupName: string; count: number; sectionIdx: number; rowOffset: number }> = [];
    let cursorRow = 0;
    let maxRowExtent = 0;

    sectionRuns.forEach((sec, sIdx) => {
      rawBanners.push({
        groupName: sec.groupName,
        count: sec.indices.length,
        sectionIdx: sIdx + 1,
        rowOffset: cursorRow,
      });
      const firstCardRow = cursorRow - 0.68;
      sec.indices.forEach((memberIdx, localIdx) => {
        const col = localIdx % cols;
        const localRow = Math.floor(localIdx / cols);
        const yRow = firstCardRow - localRow;
        cardPlacement[memberIdx] = { col, rowOffset: yRow };
        maxRowExtent = Math.min(maxRowExtent, yRow);
      });
      const numCardRows = Math.ceil(sec.indices.length / cols);
      cursorRow = firstCardRow - (numCardRows - 1) - 0.96;
    });

    const topBound = rawBanners.length > 0 ? rawBanners[0].rowOffset : 0;
    const bottomBound = maxRowExtent;
    const midRowOffset = (topBound + bottomBound) / 2;

    const divisionBanners: DivisionBannerNode[] = rawBanners.map((b) => {
      const texture = buildDivisionBannerTexture(b.groupName, b.sectionIdx, b.count);
      const mat = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(bannerGeom, mat);
      masterGroup.add(mesh);
      return {
        mesh,
        mat,
        texture,
        wallRowOffset: b.rowOffset - midRowOffset,
      };
    });

    // 12 curated scatter positions cleanly below/around the opening headline
    const HERO_SLOTS: Array<[number, number, number]> = [
      [-5.6, 0.2, -1.5],
      [-3.8, -2.4, -0.8],
      [-1.4, -1.6, -2.2],
      [1.3, -2.5, -1.0],
      [3.9, -1.3, -1.8],
      [5.5, 0.1, -2.4],
      [-4.9, -1.5, -3.5],
      [-2.4, 0.5, -4.0],
      [0.1, -0.4, -3.2],
      [2.6, 0.6, -3.6],
      [4.9, -2.7, -3.0],
      [0.4, -3.1, -2.6],
    ];

    const portraitJobs: Array<{ src: string; paintImage: (img: HTMLImageElement) => void }> = [];

    const cards: CardNode[] = members.map((member, idx) => {
      const cardHolder = new THREE.Group();
      const { texture, paintImage } = buildMemberCardTexture(member, idx, maxAnisotropy);
      if (member.image) {
        portraitJobs.push({ src: member.image, paintImage });
      }
      const mat = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        alphaTest: 0.02,
        side: THREE.FrontSide,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.userData = { memberIndex: idx };
      cardHolder.add(mesh);

      const isInkCard = member.group === "Lead" || idx % 4 === 1;
      const backMat = new THREE.MeshBasicMaterial({
        color: isInkCard ? 0x181312 : 0xebe4d8,
        side: THREE.FrontSide,
      });
      const backMesh = new THREE.Mesh(backGeom, backMat);
      backMesh.rotation.y = Math.PI;
      backMesh.position.z = -0.004;
      backMesh.userData = { memberIndex: idx };
      cardHolder.add(backMesh);

      masterGroup.add(cardHolder);

      const isHeroFeatured = idx % 5 === 0 && Math.floor(idx / 5) < HERO_SLOTS.length;
      const slot = isHeroFeatured ? HERO_SLOTS[Math.floor(idx / 5)] : null;

      // Non-featured cards start deep behind/inside origin until scroll opens Cylinder
      const sx = slot ? slot[0] : Math.cos(idx) * 1.4;
      const sy = slot ? slot[1] : Math.sin(idx) * 1.2;
      const sz = slot ? slot[2] : -12;

      return {
        group: cardHolder,
        mesh,
        backMesh,
        member,
        texture,
        scatterPos: new THREE.Vector3(sx, sy, sz),
        scatterRot: new THREE.Euler(
          Math.sin(idx * 1.4) * 0.34,
          Math.cos(idx * 1.1) * 0.42,
          Math.sin(idx * 0.7) * 0.24
        ),
        seed: idx * 0.55,
        isHeroFeatured,
        wallCol: cardPlacement[idx]?.col ?? idx % cols,
        wallRowOffset: (cardPlacement[idx]?.rowOffset ?? 0) - midRowOffset,
      };
    });

    // Queue portrait loads at <=640px wide, max 6 concurrent so 100+ portraits never stall GPU/network
    if (portraitJobs.length > 0) {
      let nextJob = 0;
      const loadOnePortrait = (src: string, paintImage: (img: HTMLImageElement) => void, useRaw = false) =>
        new Promise<void>((resolve) => {
          if (disposed) {
            resolve();
            return;
          }
          const img = new window.Image();
          img.crossOrigin = "anonymous";
          img.decoding = "async";
          img.onload = () => {
            if (!disposed) paintImage(img);
            resolve();
          };
          img.onerror = () => {
            if (!useRaw && !disposed) {
              void loadOnePortrait(src, paintImage, true).then(resolve);
            } else {
              resolve();
            }
          };
          img.src = useRaw ? src : resolveSpiralPortraitUrl(src);
        });

      const worker = async () => {
        while (!disposed && nextJob < portraitJobs.length) {
          const job = portraitJobs[nextJob++];
          await loadOnePortrait(job.src, job.paintImage);
        }
      };

      const concurrency = Math.min(6, portraitJobs.length);
      for (let w = 0; w < concurrency; w++) {
        void worker();
      }
    }

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let hoveredMesh: THREE.Mesh | null = null;
    let pointerDownPos = { x: 0, y: 0 };

    const interactiveMeshes = cards.flatMap((c) => [c.mesh, c.backMesh]);

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
      pointer.tx = nx;
      pointer.ty = ny;

      pointerNdc.set(nx, ny);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      hoveredMesh = hits.length > 0 ? (hits[0].object as THREE.Mesh) : null;
      host.style.cursor = hoveredMesh ? "pointer" : "default";
    };

    const handlePickMember = (clientX: number, clientY: number) => {
      const rect = host.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0) {
        const hit = hits[0];
        const hitIdx = hit.object.userData.memberIndex as number;
        const m = members[hitIdx];
        if (!m) return;

        // Distinct UV click hit-boxes matching rendered bottom social icon badges
        const badgeUrls = [m.linkedin, m.github, m.instagram].filter(
          (u): u is string => Boolean(u)
        );
        if (hit.uv && hit.uv.y <= 0.14 && badgeUrls.length > 0) {
          for (let bIdx = 0; bIdx < Math.min(3, badgeUrls.length); bIdx++) {
            const minX = 0.045 + bIdx * 0.109;
            const maxX = minX + 0.095;
            if (hit.uv.x >= minX && hit.uv.x <= maxX) {
              window.open(badgeUrls[bIdx], "_blank", "noopener,noreferrer");
              return;
            }
          }
        }
        onSelectRef.current(m);
      }
    };

    let lastHandledAt = 0;

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moved > 10) return;
      lastHandledAt = performance.now();
      handlePickMember(e.clientX, e.clientY);
    };

    const onClick = (e: MouseEvent) => {
      if (performance.now() - lastHandledAt < 350) return;
      handlePickMember(e.clientX, e.clientY);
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
    host.addEventListener("click", onClick);
    window.addEventListener("resize", onResize);

    let smoothP = progressRef.current;
    const startTime = performance.now();

    const animate = (now: number) => {
      if (disposed) return;
      const t = (now - startTime) * 0.001;

      // Slower silky scroll damping so motion feels unhurried & weighted
      smoothP = lerp(smoothP, progressRef.current, 0.065);
      pointer.x = lerp(pointer.x, pointer.tx, 0.07);
      pointer.y = lerp(pointer.y, pointer.ty, 0.07);

      const p = clamp01(smoothP);

      // Slow deliberate phases spanning full scroll height:
      // 0.00-0.14 Scatter | 0.14-0.32 Angled Cylinder | 0.32-0.52 Angled Spiral
      // 0.52-0.68 Tilted Mosaic Wall ("Our Team.") | 0.68-0.78 Straighten & Zoom Bigger
      // 0.78-1.00 Smooth vertical pan across all 15 rows of 60 larger straightened cards
      const wCyl = smoothstep(0.08, 0.24, p) * (1 - smoothstep(0.32, 0.45, p));
      const wHelix = smoothstep(0.30, 0.43, p) * (1 - smoothstep(0.50, 0.62, p));
      const wWall = smoothstep(0.49, 0.64, p);
      const wStraighten = smoothstep(0.67, 0.78, p);
      const wPan = smoothstep(0.77, 1.0, p);

      // Initial Spiral & Cylinder sit at a crisp 3D angle, intensifying at Angled Wall, flattening to 0 at Stage 5
      const angledSpiralFactor = clamp01(wCyl * 0.75 + wHelix * 0.9 + wWall * (1 - wStraighten));
      const wallTiltOnly = wWall * (1 - wStraighten);

      // Sectioned 4-column mosaic grid metrics so every division sits cleanly under its heading
      const wallSpaceX = lerp(1.78, 2.36, wStraighten);
      const wallSpaceY = lerp(2.24, 2.94, wStraighten);

      const topWorldY = (topBound - midRowOffset) * wallSpaceY;
      const bottomWorldY = (bottomBound - midRowOffset) * wallSpaceY;
      const glideStart = Math.min(0, -topWorldY + 1.9);
      const glideEnd = Math.max(0, -bottomWorldY - 1.35);
      const glideY = lerp(glideStart, glideEnd, wPan);

      const bannerAlpha = smoothstep(0.58, 0.76, p);
      const bannerScale = lerp(0.86, 1.24, wStraighten);
      divisionBanners.forEach((b) => {
        b.mesh.visible = bannerAlpha > 0.02;
        if (!b.mesh.visible) return;
        b.mat.opacity = bannerAlpha;
        b.mesh.position.set(0, b.wallRowOffset * wallSpaceY, 0.02);
        b.mesh.scale.setScalar(bannerScale);
      });

      masterGroup.position.x = lerp(0, -2.55 * wallTiltOnly, wWall);
      masterGroup.position.y = lerp(0, glideY, wStraighten);
      masterGroup.rotation.y = lerp(0.32 * angledSpiralFactor, 0.46 * wallTiltOnly, wWall);
      masterGroup.rotation.x = lerp(-0.24 * angledSpiralFactor, -0.22 * wallTiltOnly, wWall);
      masterGroup.rotation.z = lerp(0.14 * angledSpiralFactor, 0.11 * wallTiltOnly, wWall);

      camera.position.x = pointer.x * 0.3 * (1 - wStraighten * 0.75);
      camera.position.y = pointer.y * 0.22 * (1 - wStraighten * 0.75);
      // Frame the 4-column wall close and crisp so cards & division banners fill the viewport cleanly
      camera.position.z = lerp(lerp(13.0, 14.4, angledSpiralFactor), 8.4, wStraighten);
      camera.lookAt(0, 0, 0);

      const n = cards.length;
      const heroCrowdReveal = smoothstep(0.05, 0.2, p);

      cards.forEach((node, idx) => {
        const { group, mesh, backMesh, scatterPos, scatterRot, seed, isHeroFeatured, wallCol, wallRowOffset } = node;
        const cardPresence = isHeroFeatured ? 1 : heroCrowdReveal;
        group.visible = cardPresence > 0.02;
        if (!group.visible) return;

        // 1. Wide orbit scatter (slow gentle drift)
        const sX = scatterPos.x + Math.sin(t * 0.26 + seed) * 0.14;
        const sY = scatterPos.y + Math.cos(t * 0.22 + seed) * 0.16;
        const sZ = scatterPos.z;

        // 2. Angled Radial Cylinder (slower spin speed: t * 0.055 + p * 2.6)
        const layerIndex = idx % 2;
        const cylAngle = (idx / n) * Math.PI * 2 + p * 2.6 + t * 0.055;
        const cylRadius = 3.25;
        const cX = Math.sin(cylAngle) * cylRadius;
        const cY = (layerIndex - 0.5) * 1.45;
        const cZ = Math.cos(cylAngle) * cylRadius - 0.6;

        // 3. Multi-turn Ascending Spiral Helix (slower rotation)
        const helixU = idx / Math.max(n - 1, 1);
        const helixTheta = helixU * Math.PI * 4.5 - p * 2.2 - t * 0.04;
        const helixRad = 1.9 + helixU * 2.9;
        const hX = Math.sin(helixTheta) * helixRad - (1 - helixU) * 1.0;
        const hY = (helixU - 0.5) * 5.8;
        const hZ = Math.cos(helixTheta) * helixRad - 2.4;

        // 4 & 5. Sectioned 4-Column Grid grouped cleanly beneath each division heading
        const wX = (wallCol - (cols - 1) / 2) * wallSpaceX;
        const wY = wallRowOffset * wallSpaceY;
        const wZ = 0;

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

        const rx = lerp(
          lerp(scatterRot.x + Math.sin(t * 0.18 + seed) * 0.06, 0, wCyl),
          0,
          Math.max(wHelix, wWall)
        );
        const ry = lerp(
          lerp(scatterRot.y + Math.cos(t * 0.16 + seed) * 0.07, cylAngle, wCyl),
          lerp(helixTheta, 0, wWall),
          Math.max(wHelix, wWall)
        );
        const rz = lerp(scatterRot.z, 0, clamp01(wCyl + wHelix + wWall));

        group.rotation.set(rx, ry, rz);

        const isHover = hoveredMesh === mesh || hoveredMesh === backMesh;
        const baseScale = lerp(0.86, 1.24, wStraighten) * cardPresence;
        group.scale.setScalar(isHover ? baseScale * 1.06 : baseScale);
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
      host.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
      geom.dispose();
      backGeom.dispose();
      bannerGeom.dispose();
      divisionBanners.forEach((b) => {
        b.texture.dispose();
        b.mat.dispose();
      });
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
