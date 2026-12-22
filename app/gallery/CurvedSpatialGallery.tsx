"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GalleryCluster } from "@/data/site";
import { canCreateWebGLContext, markWebGLUnavailable } from "@/lib/motion";

interface CurvedSpatialGalleryProps {
  clusters: GalleryCluster[];
  scrollProgressRef: React.MutableRefObject<number>;
  onHoverCluster: (cluster: GalleryCluster | null) => void;
  onSelectCluster: (cluster: GalleryCluster) => void;
  onContextError?: () => void;
  isOpen?: boolean;
}

const CELL_W = 8.4;
const CELL_D = 6.2;
const GRID_HALF_X = 2; // 5 cols visible (-2..+2)
const GRID_HALF_Z = 2; // 5 rows visible (-2..+2)

/** Convex spherical-cylinder bend matching Griflan Labs' curved grid curvature */
function domeY(dx: number, dz: number): number {
  return -(dx * dx * 0.011 + dz * dz * 0.0082);
}

function domeSlopeX(dx: number): number {
  return -2 * dx * 0.011;
}

function domeSlopeZ(dz: number): number {
  return -2 * dz * 0.0082;
}

export function CurvedSpatialGallery({
  clusters,
  scrollProgressRef,
  onHoverCluster,
  onSelectCluster,
  onContextError,
  isOpen = false,
}: CurvedSpatialGalleryProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const clustersRef = useRef(clusters);
  clustersRef.current = clusters;

  const hoverCbRef = useRef(onHoverCluster);
  hoverCbRef.current = onHoverCluster;
  const selectCbRef = useRef(onSelectCluster);
  selectCbRef.current = onSelectCluster;
  const onContextErrorRef = useRef(onContextError);
  onContextErrorRef.current = onContextError;
  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;

  useEffect(() => {
    const host = hostRef.current;
    if (!host || clusters.length === 0) return;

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
        alpha: false,
        preserveDrawingBuffer: true,
        powerPreference: "high-performance",
      });
    } catch {
      markWebGLUnavailable();
      onContextErrorRef.current?.();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.setClearColor(0x07080d, 1);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x07080d, 14, 34);

    const camera = new THREE.PerspectiveCamera(
      46,
      Math.max(host.clientWidth, 1) / Math.max(host.clientHeight, 1),
      0.1,
      80
    );
    // Angled elevated observer pitch gazing across curved grid field
    camera.position.set(0, 7.6, 10.6);
    camera.lookAt(0, -1.2, -3.5);

    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    // 1. Preload texture pool (shared cleanly across clusters, preserving aspect ratio without cropping)
    const loader = new THREE.TextureLoader();
    const texCache = new Map<string, THREE.Texture>();
    const cardAspect = 2.15 / 1.56;
    const computeFitScale = (img?: { width?: number; height?: number }): [number, number] => {
      const w = img?.width ?? 0;
      const h = img?.height ?? 0;
      if (!w || !h) return [1, 1];
      const imgAspect = w / h;
      return imgAspect >= cardAspect
        ? [1, cardAspect / imgAspect]
        : [imgAspect / cardAspect, 1];
    };
    clusters.forEach((c) => {
      c.frames.forEach((f) => {
        if (!texCache.has(f.src)) {
          const t = loader.load(f.src, (loaded) => {
            loaded.userData.fitScale = computeFitScale(loaded.image);
            slots.forEach((slot) => {
              slot.tiles.forEach((tile) => {
                if (tile.userData.texSrc === f.src) {
                  const [fx, fz] = loaded.userData.fitScale as [number, number];
                  tile.scale.set(fx, 1, fz);
                }
              });
            });
          });
          t.colorSpace = THREE.SRGBColorSpace;
          t.anisotropy = 4;
          texCache.set(f.src, t);
        }
      });
    });

    // 2. Curved Hairline Perspective Grid Mesh
    const gridVerts: number[] = [];
    const span = 26;
    const subLines = 44;
    const segments = 48;

    for (let i = 0; i <= subLines; i++) {
      const u = -span + (i / subLines) * (span * 2);
      for (let s = 0; s < segments; s++) {
        const v0 = -span + (s / segments) * (span * 2);
        const v1 = -span + ((s + 1) / segments) * (span * 2);
        // Line along Z
        gridVerts.push(u, domeY(u, v0) - 0.06, v0, u, domeY(u, v1) - 0.06, v1);
        // Line along X
        gridVerts.push(v0, domeY(v0, u) - 0.06, u, v1, domeY(v1, u) - 0.06, u);
      }
    }

    const gridGeom = new THREE.BufferGeometry();
    gridGeom.setAttribute("position", new THREE.Float32BufferAttribute(gridVerts, 3));
    const gridMat = new THREE.LineBasicMaterial({
      color: 0x262b38,
      transparent: true,
      opacity: 0.78,
    });
    const gridLines = new THREE.LineSegments(gridGeom, gridMat);
    scene.add(gridLines);

    // 3. Active Cell Highlight Frame (luminous outline hovering cursor target)
    const hlVerts = new Float32Array(24);
    const hlGeom = new THREE.BufferGeometry();
    hlGeom.setAttribute("position", new THREE.BufferAttribute(hlVerts, 3));
    const hlMat = new THREE.LineBasicMaterial({
      color: 0xf5b841,
      transparent: true,
      opacity: 0,
    });
    const highlightBox = new THREE.LineSegments(hlGeom, hlMat);
    scene.add(highlightBox);

    // 4. Pooled 5x5 Grid of 6-tile Multi-Card Clusters (wraps endlessly)
    const cardGeom = new THREE.PlaneGeometry(2.15, 1.56);
    cardGeom.rotateX(-Math.PI / 2); // Flat onto horizon

    // Local 3 cols x 2 rows layout within each cluster cell
    const TILE_OFFSETS: Array<[number, number]> = [
      [-2.32, -0.88],
      [0.0, -0.88],
      [2.32, -0.88],
      [-2.32, 0.88],
      [0.0, 0.88],
      [2.32, 0.88],
    ];

    interface PooledSlot {
      gridDx: number;
      gridDz: number;
      group: THREE.Group;
      tiles: THREE.Mesh[];
      hitPlane: THREE.Mesh;
      clusterIndex: number;
    }

    const slots: PooledSlot[] = [];
    const hitTargets: THREE.Mesh[] = [];
    const hitGeom = new THREE.PlaneGeometry(CELL_W * 0.88, CELL_D * 0.72);
    hitGeom.rotateX(-Math.PI / 2);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });

    for (let gz = -GRID_HALF_Z; gz <= GRID_HALF_Z; gz++) {
      for (let gx = -GRID_HALF_X; gx <= GRID_HALF_X; gx++) {
        const group = new THREE.Group();
        const tiles: THREE.Mesh[] = [];

        for (let k = 0; k < 6; k++) {
          const mat = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.96,
          });
          const tile = new THREE.Mesh(cardGeom, mat);
          tile.position.set(TILE_OFFSETS[k][0], 0, TILE_OFFSETS[k][1]);
          group.add(tile);
          tiles.push(tile);
        }

        const hitPlane = new THREE.Mesh(hitGeom, hitMat);
        hitPlane.position.y = 0.04;
        group.add(hitPlane);
        hitTargets.push(hitPlane);

        scene.add(group);
        const slotIdx = slots.length;
        hitPlane.userData = { slotIndex: slotIdx };
        slots.push({
          gridDx: gx,
          gridDz: gz,
          group,
          tiles,
          hitPlane,
          clusterIndex: -1,
        });
      }
    }

    // Panning (drag + scroll-driven travel) + Smooth Zoom Dive State
    const dragPan = { x: 0, z: 0, vx: 0, vz: 0 };
    const pan = { x: 0, z: 0 };
    let smoothScrollZ = scrollProgressRef.current * 42;
    const pointerNdc = new THREE.Vector2(99, 99);
    const raycaster = new THREE.Raycaster();
    let isDragging = false;
    let lastClient = { x: 0, y: 0 };
    let dragDistance = 0;
    let hoveredSlotIdx: number | null = null;
    let lastReportedClusterId: string | null = null;
    let diveTarget: { slotIdx: number; progress: number } | null = null;

    const onPointerDown = (e: PointerEvent) => {
      if (diveTarget) return;
      isDragging = true;
      lastClient = { x: e.clientX, y: e.clientY };
      dragDistance = 0;
      host.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - lastClient.x;
        const dy = e.clientY - lastClient.y;
        lastClient = { x: e.clientX, y: e.clientY };
        dragDistance += Math.hypot(dx, dy);
        dragPan.x -= dx * 0.02;
        dragPan.z -= dy * 0.02;
        dragPan.vx = -dx * 0.012;
        dragPan.vz = -dy * 0.012;
      }
    };

    const onPointerUp = () => {
      if (!isDragging) return;
      isDragging = false;
      host.style.cursor = hoveredSlotIdx !== null ? "pointer" : "grab";

      if (dragDistance < 8 && !diveTarget && !isOpenRef.current) {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(hitTargets, false);
        if (hits.length > 0) {
          const sIdx = hits[0].object.userData.slotIndex as number;
          const slot = slots[sIdx];
          if (slot && slot.clusterIndex >= 0) {
            const c = clustersRef.current[slot.clusterIndex];
            if (c) {
              diveTarget = { slotIdx: sIdx, progress: 0 };
              selectCbRef.current(c);
            }
          }
        }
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

    host.style.cursor = "grab";
    host.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("resize", onResize);

    const lookTarget = new THREE.Vector3(0, -1.2, -3.5);
    const baseCamPos = new THREE.Vector3(0, 7.6, 10.6);

    const animate = () => {
      if (disposed) return;

      // Blend pointer drag inertia smoothly with long 520vh scroll progress
      if (!isDragging && !diveTarget) {
        dragPan.x += dragPan.vx;
        dragPan.z += dragPan.vz;
        dragPan.vx *= 0.92;
        dragPan.vz *= 0.92;
      }
      const targetScrollZ = scrollProgressRef.current * 42;
      smoothScrollZ += (targetScrollZ - smoothScrollZ) * 0.08;

      pan.x = dragPan.x;
      pan.z = dragPan.z - smoothScrollZ;

      // Keep curved grid lines subtly anchored to fractional cell pan offset
      const fracX = ((pan.x % CELL_W) + CELL_W) % CELL_W;
      const fracZ = ((pan.z % CELL_D) + CELL_D) % CELL_D;
      gridLines.position.x = -fracX * 0.35;
      gridLines.position.z = -fracZ * 0.35;

      // Reposition & wrap every pooled cluster slot around current camera cell
      const baseCellX = Math.floor(pan.x / CELL_W);
      const baseCellZ = Math.floor(pan.z / CELL_D);
      const list = clustersRef.current;

      slots.forEach((slot) => {
        const cx = baseCellX + slot.gridDx;
        const cz = baseCellZ + slot.gridDz;
        const wx = cx * CELL_W - pan.x;
        const wz = cz * CELL_D - pan.z;

        // Toroidal cluster index assignment
        const len = Math.max(list.length, 1);
        const mappedIdx = (((cx * 3 + cz * 5) % len) + len) % len;

        if (slot.clusterIndex !== mappedIdx) {
          slot.clusterIndex = mappedIdx;
          const cl = list[mappedIdx];
          if (cl) {
            slot.tiles.forEach((mesh, k) => {
              const frame = cl.frames[k % cl.frames.length];
              const tex = frame ? texCache.get(frame.src) : undefined;
              const mat = mesh.material as THREE.MeshBasicMaterial;
              mesh.userData.texSrc = frame?.src ?? "";
              if (tex && mat.map !== tex) {
                mat.map = tex;
                mat.needsUpdate = true;
              }
              const fit =
                (tex?.userData?.fitScale as [number, number] | undefined) ??
                computeFitScale(
                  tex?.image as { width?: number; height?: number } | undefined
                );
              mesh.scale.set(fit[0], 1, fit[1]);
            });
          }
        }

        // Anchor flush to convex dome surface + orient tangent to curvature
        const wy = domeY(wx, wz);
        slot.group.position.set(wx, wy, wz);
        slot.group.rotation.set(-domeSlopeZ(wz), 0, domeSlopeX(wx));
      });

      // Hover detection & glowing active grid boundary box
      if (!isDragging && !diveTarget) {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(hitTargets, false);
        if (hits.length > 0) {
          const sIdx = hits[0].object.userData.slotIndex as number;
          hoveredSlotIdx = sIdx;
          const slot = slots[sIdx];
          const cl = slot && slot.clusterIndex >= 0 ? list[slot.clusterIndex] : null;
          if (cl && cl.id !== lastReportedClusterId) {
            lastReportedClusterId = cl.id;
            hoverCbRef.current(cl);
          }
          host.style.cursor = "pointer";

          if (slot) {
            const hx = CELL_W * 0.45;
            const hz = CELL_D * 0.37;
            const sx = slot.group.position.x;
            const sz = slot.group.position.z;
            const pts = [
              [sx - hx, sz - hz],
              [sx + hx, sz - hz],
              [sx + hx, sz + hz],
              [sx - hx, sz + hz],
            ].map(([px, pz]) => [px, domeY(px, pz) + 0.06, pz]);

            const posArr = hlGeom.attributes.position.array as Float32Array;
            for (let edge = 0; edge < 4; edge++) {
              const a = pts[edge];
              const b = pts[(edge + 1) % 4];
              posArr[edge * 6 + 0] = a[0];
              posArr[edge * 6 + 1] = a[1];
              posArr[edge * 6 + 2] = a[2];
              posArr[edge * 6 + 3] = b[0];
              posArr[edge * 6 + 4] = b[1];
              posArr[edge * 6 + 5] = b[2];
            }
            hlGeom.attributes.position.needsUpdate = true;
            hlMat.opacity = 0.9;
          }
        } else {
          hoveredSlotIdx = null;
          hlMat.opacity = 0;
          if (lastReportedClusterId !== null) {
            lastReportedClusterId = null;
            hoverCbRef.current(null);
          }
          host.style.cursor = "grab";
        }
      }

      // Single continuous camera dive & settle when opening/closing a cluster
      if (diveTarget) {
        if (isOpenRef.current) {
          diveTarget.progress = Math.min(1, diveTarget.progress + 0.032);
        } else {
          diveTarget.progress = Math.max(0, diveTarget.progress - 0.055);
          if (diveTarget.progress <= 0) {
            diveTarget = null;
          }
        }
      }

      if (diveTarget) {
        const t = diveTarget.progress;
        const ease = 1 - Math.pow(1 - t, 3.8);
        const slot = slots[diveTarget.slotIdx];
        const tx = slot ? slot.group.position.x : 0;
        const ty = slot ? slot.group.position.y : 0;
        const tz = slot ? slot.group.position.z : 0;

        camera.position.set(
          baseCamPos.x + (tx - baseCamPos.x) * ease,
          baseCamPos.y + (ty + 2.75 - baseCamPos.y) * ease,
          baseCamPos.z + (tz + 0.25 - baseCamPos.z) * ease
        );
        lookTarget.set(
          tx * ease,
          -1.2 + (ty - -1.2) * ease,
          -3.5 + (tz - 0.02 - -3.5) * ease
        );
        camera.lookAt(lookTarget);

        // Gently fade outer highlight while diving
        hlMat.opacity = Math.max(0, 0.9 * (1 - t * 2.2));
      } else {
        camera.position.copy(baseCamPos);
        camera.lookAt(0, -1.2, -3.5);
      }

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      host.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      gridGeom.dispose();
      gridMat.dispose();
      hlGeom.dispose();
      hlMat.dispose();
      cardGeom.dispose();
      hitGeom.dispose();
      hitMat.dispose();
      slots.forEach((s) =>
        s.tiles.forEach((t) => (t.material as THREE.MeshBasicMaterial).dispose())
      );
      texCache.forEach((tex) => tex.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [clusters, scrollProgressRef]);

  return <div ref={hostRef} className="relative h-full w-full touch-none select-none" />;
}
