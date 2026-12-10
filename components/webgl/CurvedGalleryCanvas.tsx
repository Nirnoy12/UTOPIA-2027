"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GalleryItem } from "@/data/gallery";

interface CurvedGalleryCanvasProps {
  items: GalleryItem[];
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
  onOpenLightbox: (item: GalleryItem) => void;
}

export function CurvedGalleryCanvas({
  items,
  activeIndex,
  onSelectIndex,
  onOpenLightbox,
}: CurvedGalleryCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef(items);
  itemsRef.current = items;

  const targetAngleRef = useRef<number>(0);

  useEffect(() => {
    const count = Math.max(items.length, 1);
    targetAngleRef.current = -(activeIndex / count) * Math.PI * 2;
  }, [activeIndex, items.length]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let rafId = 0;
    let disposed = false;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070910, 0.06);

    const camera = new THREE.PerspectiveCamera(
      46,
      Math.max(host.clientWidth, 1) / Math.max(host.clientHeight, 1),
      0.1,
      40
    );
    camera.position.set(0, 0.25, 0.2);

    const ambient = new THREE.AmbientLight(0xfcf6ea, 1.05);
    scene.add(ambient);

    const centerSpot = new THREE.PointLight(0xf5b841, 2.2, 22);
    centerSpot.position.set(0, 3.2, -1);
    scene.add(centerSpot);

    const group = new THREE.Group();
    scene.add(group);

    // Subtle reflective pond disk at gallery floor
    const floorGeom = new THREE.CircleGeometry(9, 48);
    const floorMat = new THREE.MeshBasicMaterial({
      color: 0x0b1020,
      transparent: true,
      opacity: 0.55,
    });
    const floor = new THREE.Mesh(floorGeom, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.25;
    scene.add(floor);

    const loader = new THREE.TextureLoader();
    const radius = 6.4;
    const n = Math.max(items.length, 1);
    const frameGeom = new THREE.PlaneGeometry(2.3, 1.85, 8, 8);
    // Curve the plane outward matching cylindrical exhibition wall
    const posAttr = frameGeom.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      posAttr.setZ(i, 0.07 * x * x);
    }
    frameGeom.computeVertexNormals();

    const meshes: THREE.Mesh[] = [];
    const reflectionMeshes: THREE.Mesh[] = [];

    items.forEach((item, idx) => {
      const tex = loader.load(item.src);
      tex.colorSpace = THREE.SRGBColorSpace;
      const mat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.32,
        metalness: 0.1,
        side: THREE.DoubleSide,
      });

      const theta = (idx / n) * Math.PI * 2;
      const mesh = new THREE.Mesh(frameGeom, mat);
      mesh.position.set(Math.sin(theta) * radius, 0.15, -Math.cos(theta) * radius);
      mesh.rotation.y = -theta;
      mesh.userData = { index: idx };
      group.add(mesh);
      meshes.push(mesh);

      // Mirror water reflection beneath frame (Monet oval room signature!)
      const refMat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.17,
        side: THREE.DoubleSide,
      });
      const refMesh = new THREE.Mesh(frameGeom, refMat);
      refMesh.position.set(Math.sin(theta) * radius, -2.05, -Math.cos(theta) * radius);
      refMesh.rotation.y = -theta;
      refMesh.scale.set(1, -0.75, 1);
      group.add(refMesh);
      reflectionMeshes.push(refMesh);
    });

    let currentAngle = targetAngleRef.current;
    let isDragging = false;
    let dragStartX = 0;
    let dragMoved = 0;
    let pointerOffsetX = 0;
    let pointerOffsetY = 0;

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragMoved = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointerOffsetX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 0.25;
      pointerOffsetY = -((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 0.15;

      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      dragStartX = e.clientX;
      dragMoved += Math.abs(dx);
      targetAngleRef.current += dx * 0.0045;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      if (dragMoved < 8) {
        const rect = host.getBoundingClientRect();
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(meshes, false);
        if (hits.length > 0) {
          const hitIdx = hits[0].object.userData.index as number;
          const clickedItem = itemsRef.current[hitIdx];
          if (clickedItem) {
            onSelectIndex(hitIdx);
            onOpenLightbox(clickedItem);
          }
        }
      }
    };

    const onResize = () => {
      if (!host || disposed) return;
      camera.aspect = Math.max(host.clientWidth, 1) / Math.max(host.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    };

    host.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("resize", onResize);

    const startTime = performance.now();

    const animate = (now: number) => {
      if (disposed) return;
      const t = (now - startTime) * 0.001;
      currentAngle += (targetAngleRef.current - currentAngle) * 0.09;
      group.rotation.y = currentAngle;

      camera.position.x += (pointerOffsetX - camera.position.x) * 0.08;
      camera.position.y += (0.25 + pointerOffsetY - camera.position.y) * 0.08;
      camera.lookAt(0, 0.05, -5.5);

      meshes.forEach((m, i) => {
        m.position.y = 0.15 + Math.sin(t * 0.9 + i) * 0.05;
      });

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
      frameGeom.dispose();
      floorGeom.dispose();
      floorMat.dispose();
      meshes.forEach((m) => {
        const mat = m.material as THREE.MeshStandardMaterial;
        mat.map?.dispose();
        mat.dispose();
      });
      reflectionMeshes.forEach((m) => {
        (m.material as THREE.MeshBasicMaterial).dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [items, onOpenLightbox, onSelectIndex]);

  return (
    <div
      ref={hostRef}
      data-cursor="drag"
      className="relative h-[440px] w-full cursor-grab overflow-hidden rounded-[1.5rem] border border-[#fcf6ea]/15 bg-[#070910] active:cursor-grabbing lg:h-[540px]"
    />
  );
}
