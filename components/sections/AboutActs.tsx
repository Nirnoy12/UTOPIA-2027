"use client";

import { useEffect, useRef, useState } from "react";
import { useDeviceCapabilities } from "@/lib/motion";

// Replace the files in /public/videos with your real clips (keep the same names).
const ACTS = [
  {
    time: "Noon",
    title: "Dhol in the courtyard",
    text: "Drums, brass and hand-painted banners open the day.",
    video: "/videos/about-1.mp4",
  },
  {
    time: "Dusk",
    title: "Baithak on the steps",
    text: "Acoustic sets gather the campus as the light turns gold.",
    video: "/videos/about-2.mp4",
  },
  {
    time: "Night",
    title: "Floodlit dance battles",
    text: "Crews face off while the whole courtyard cheers.",
    video: "/videos/about-3.mp4",
  },
];

export function AboutActs() {
  const sectionRef = useRef<HTMLElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [act, setAct] = useState(0);
  const [failed, setFailed] = useState(false);
  const { prefersReducedMotion } = useDeviceCapabilities();
  const flat = prefersReducedMotion || failed;

  useEffect(() => {
    const section = sectionRef.current;
    const mount = mountRef.current;
    if (flat || !section || !mount) return;
    let disposed = false;
    let cleanup = () => {};

    import("three")
      .then((THREE) => {
        if (disposed) return;
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
        const ring = new THREE.Group();
        scene.add(ring);
        const bin: { dispose: () => void }[] = [renderer];
        const css = getComputedStyle(document.documentElement);
        const gold = new THREE.Color(css.getPropertyValue("--color-highlight").trim() || "#f5a40f");

        // Three curved video screens
        const arc = (Math.PI * 100) / 180;
        const videos = ACTS.map((item, i) => {
          const video = document.createElement("video");
          video.src = item.video;
          video.muted = true;
          video.loop = true;
          video.playsInline = true;
          video.preload = "auto";
          video.setAttribute("muted", "");
          video.setAttribute("playsinline", "");
          video.load();

          const map = new THREE.VideoTexture(video);
          map.colorSpace = THREE.SRGBColorSpace;
          const geometry = new THREE.CylinderGeometry(
            4,
            4,
            3.93,
            48,
            1,
            true,
            (i * Math.PI * 2) / 3 - arc / 2,
            arc
          );
          const material = new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide });
          ring.add(new THREE.Mesh(geometry, material));
          bin.push(map, geometry, material);
          return video;
        });

        // Stage lighting rails above and below
        const rail = new THREE.TorusGeometry(4.15, 0.025, 8, 160);
        const railMaterial = new THREE.MeshBasicMaterial({ color: gold });
        for (const y of [-2.15, 2.15]) {
          const mesh = new THREE.Mesh(rail, railMaterial);
          mesh.rotation.x = Math.PI / 2;
          mesh.position.y = y;
          ring.add(mesh);
        }

        // Floating marigold dust
        const points: number[] = [];
        for (let i = 0; i < 700; i++) {
          const a = Math.random() * Math.PI * 2;
          const r = 4.6 + Math.random() * 5;
          points.push(Math.sin(a) * r, (Math.random() - 0.5) * 9, Math.cos(a) * r);
        }
        const dustGeometry = new THREE.BufferGeometry();
        dustGeometry.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
        const dustMaterial = new THREE.PointsMaterial({ color: gold, size: 0.07 });
        const dust = new THREE.Points(dustGeometry, dustMaterial);
        scene.add(dust);
        bin.push(rail, railMaterial, dustGeometry, dustMaterial);

        const resizer = new ResizeObserver(() => {
          const { clientWidth: w, clientHeight: h } = mount;
          if (!w || !h) return;
          renderer.setSize(w, h);
          camera.aspect = w / h;
          camera.position.z = 4 + Math.max(8.3, 8.9 / camera.aspect);
          camera.updateProjectionMatrix();
        });
        resizer.observe(mount);

        // Play only while the section is on screen
        let visible = false;
        const watcher = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          for (const video of videos) {
            if (visible) video.play().catch(() => {});
            else video.pause();
          }
        });
        watcher.observe(section);

        let pointer = 0;
        const onPointer = (e: PointerEvent) => {
          pointer = e.clientX / window.innerWidth - 0.5;
        };
        window.addEventListener("pointermove", onPointer, { passive: true });

        let frame = 0;
        let turn = 0;
        let lastAct = 0;
        const render = (time: number) => {
          frame = requestAnimationFrame(render);
          if (!visible) return;
          const box = section.getBoundingClientRect();
          const denom = Math.max(1, box.height - window.innerHeight);
          const progress = Math.min(1, Math.max(0, -box.top / denom));
          const nextAct = Math.round(progress * 2);
          if (nextAct !== lastAct) {
            lastAct = nextAct;
            setAct(nextAct);
          }
          turn += (progress * 2 - turn) * 0.08;
          ring.rotation.y = (-turn * Math.PI * 2) / 3 + pointer * 0.15;
          dust.rotation.y = time * 0.00004 - turn * 0.4;
          camera.position.y = Math.sin(time * 0.0005) * 0.15;
          renderer.render(scene, camera);
        };
        frame = requestAnimationFrame(render);

        cleanup = () => {
          cancelAnimationFrame(frame);
          resizer.disconnect();
          watcher.disconnect();
          window.removeEventListener("pointermove", onPointer);
          for (const video of videos) {
            video.pause();
            video.removeAttribute("src");
            video.load();
          }
          bin.forEach((item) => item.dispose());
          renderer.domElement.remove();
        };
      })
      .catch(() => setFailed(true));

    return () => {
      disposed = true;
      cleanup();
    };
  }, [flat]);

  const jump = (i: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + (i / 2) * (section.offsetHeight - window.innerHeight),
      behavior: "smooth",
    });
  };

  // Simple version for reduced motion or no WebGL
  if (flat) {
    return (
      <section className="bg-[var(--stage-bg)] py-20 text-[var(--stage-ink)]">
        <div className="mx-auto grid max-w-[1360px] gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-10">
          {ACTS.map((item) => (
            <figure key={item.time}>
              <video
                src={item.video}
                controls
                muted
                playsInline
                preload="metadata"
                className="aspect-square w-full rounded-xl object-cover"
              />
              <figcaption className="mt-3">
                <h2 className="font-display text-2xl font-bold">{item.title}</h2>
                <p className="text-sm text-[var(--stage-ink-muted)]">{item.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="A day at UTOPIA"
      className="relative h-[300vh] bg-[var(--stage-bg)] text-[var(--stage-ink)]"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[14vh] select-none text-center font-display text-[24vw] font-extrabold uppercase leading-none text-highlight opacity-20"
        >
          {ACTS[act].time}
        </p>
        <div ref={mountRef} className="absolute inset-0" />
        <div className="absolute inset-x-4 bottom-24 rounded-xl border border-[var(--stage-border)] bg-[var(--stage-surface)]/95 p-5 backdrop-blur-md sm:left-10 sm:right-auto sm:max-w-sm lg:bottom-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-highlight">
            Act 0{act + 1} · {ACTS[act].time}
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">{ACTS[act].title}</h2>
          <p className="mt-2 text-sm text-[var(--stage-ink-muted)]">{ACTS[act].text}</p>
          <div className="mt-4 flex gap-2">
            {ACTS.map((item, i) => (
              <button
                key={item.time}
                type="button"
                onClick={() => jump(i)}
                aria-pressed={i === act}
                className={`rounded-pill border px-4 py-1.5 text-xs font-semibold transition-colors ${
                  i === act
                    ? "border-highlight bg-highlight text-highlight-ink"
                    : "border-[var(--stage-border)] text-[var(--stage-ink-muted)] hover:text-[var(--stage-ink)]"
                }`}
              >
                {item.time}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
