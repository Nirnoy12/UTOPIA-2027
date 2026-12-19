"use client";

import Image from "next/image";
import { type TouchEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Pause, Play, Plus } from "lucide-react";
import { RouteIntro, ScrollReveal } from "@/components/MotionSystem";
import { TransitionLink } from "@/components/ui";
import { ABOUT_FAQS } from "@/data/about";
import { SITE_CONFIG } from "@/data/site";
import {
  canCreateWebGLContext,
  markWebGLUnavailable,
  MOTION_TOKENS,
  splitReveal,
  useDeviceCapabilities,
} from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

const HERO_SLIDES = [
  {
    id: "institution",
    eyebrow: "The Institution",
    title: "About MCKVIE",
    body: "Established in 1999, MCKV Institute of Engineering (MCKVIE) is a top engineering college in West Bengal known for fostering technological learning and application. An autonomous NAAC 'A' Grade accredited institution affiliated with MAKAUT, we offer diverse B.Tech programs including Mechanical, Electrical, Computer Science, and specialized new-age courses in CSE (Data Science) and AI & Machine Learning, alongside M.Tech and MBA programs.",
    image: "/images/about/hero-institution.webp",
    alt: "MCKV Institute of Engineering main academic building and campus courtyard",
    location: "MCKV Institute of Engineering · Liluah, Howrah",
  },
  {
    id: "philosophy",
    eyebrow: "Our Philosophy",
    title: "Holistic Growth",
    body: "Beyond core academics, MCKVIE supports holistic student growth through cultural, technical and creative platforms. Students get opportunities in events, clubs, competitions and innovation activities helping them develop leadership, teamwork and creativity skills. At UTOPIA 2K27, this includes Flight of Feet (Solo & Duo and Group Dance), Octet, L'Allure, Raw and Relish, Fandom Forge and Scrap Culture.",
    image: "/images/about/hero-philosophy.webp",
    alt: "Faculty and students lighting the ceremonial inauguration lamp on the MCKVIE stage",
    location: "MCKV Institute of Engineering · Liluah, Howrah",
  },
  {
    id: "main-event",
    eyebrow: "The Main Event",
    title: "UTOPIA 2K27",
    body: "UTOPIA 2K27 is the annual cultural program of MCKV Institute of Engineering — celebrating music, dance, art, fashion, creativity, and student talent across on-stage competitions, off-stage events, and upcoming live performances. The 2027 edition combines four on-stage competitions (Octet, Flight of Feet, L'Allure and Band Performance), three off-stage competitions (Raw and Relish, Fandom Forge and Scrap Culture), and three live acts (guest artist, musical band and DJ).",
    image: "/images/about/hero-main-event.webp",
    alt: "Live band performing on the UTOPIA festival main stage under festival spotlights",
    location: "29–30 January 2027 · MCKVIE Campus",
  },
] as const;

// Hero scroll choreography: the first 60% of the pinned range browses the
// three slides (scroll position selects the slide); the final 40% collapses
// the panel into the FAQ. Kept at module scope so effects can reference it
// without churning dependency arrays.
const HERO_SLIDE_SPAN = 0.6;

const DRUMROLL_VIDEO = "/videos/drumroll.mp4";
const DRUMROLL_POSTER = "/images/about/drumroll-poster.jpg";

// The drumroll is the hero here, so the bottom-left card keeps the hero
// slideshow's headings but only a one-line-style summary of each story.
const [INSTITUTION_SLIDE, PHILOSOPHY_SLIDE, MAIN_EVENT_SLIDE] = HERO_SLIDES;

const ACTS = [
  {
    time: INSTITUTION_SLIDE.eyebrow,
    mark: "Institution",
    title: INSTITUTION_SLIDE.title,
    text: "Established in 1999, an autonomous NAAC 'A' Grade institute affiliated with MAKAUT.",
    location: INSTITUTION_SLIDE.location,
    video: DRUMROLL_VIDEO,
    poster: DRUMROLL_POSTER,
    alt: "Drumroll film of the MCKV Institute of Engineering campus at night",
  },
  {
    time: PHILOSOPHY_SLIDE.eyebrow,
    mark: "Philosophy",
    title: PHILOSOPHY_SLIDE.title,
    text: "Beyond academics, students grow through cultural, technical and creative platforms.",
    location: PHILOSOPHY_SLIDE.location,
    image: "/images/about/act-philosophy.jpg",
    alt: "Student vocalist singing on stage at UTOPIA",
  },
  {
    time: MAIN_EVENT_SLIDE.eyebrow,
    mark: "Main Event",
    title: MAIN_EVENT_SLIDE.title,
    text: "The annual cultural program — music, dance, art, fashion and student talent.",
    location: MAIN_EVENT_SLIDE.location,
    image: "/images/about/act-main-event.jpg",
    alt: "Classical dancer performing on the UTOPIA stage",
  },
] as const;

function AboutActs() {
  const sectionRef = useRef<HTMLElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const desktopControlsRef = useRef<{ pause: () => void; play: () => void } | null>(null);
  const userPausedRef = useRef(false);
  const [act, setAct] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();
  const flat = !isDesktopPointer || prefersReducedMotion || failed;

  useEffect(() => {
    userPausedRef.current = paused;
    const controls = desktopControlsRef.current;
    if (!controls) return;
    if (paused) controls.pause();
    else controls.play();
  }, [paused]);

  useEffect(() => {
    const section = sectionRef.current;
    const mount = mountRef.current;
    if (flat || !section || !mount) return;
    if (!canCreateWebGLContext()) {
      setFailed(true);
      return;
    }

    let disposed = false;
    let cleanup = () => {};
    let startObserver: IntersectionObserver | null = null;

    const start = () => {
      import("three")
        .then((THREE) => {
          if (disposed) return;
          let renderer: InstanceType<typeof THREE.WebGLRenderer>;
          try {
            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
          } catch {
            markWebGLUnavailable();
            setFailed(true);
            return;
          }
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

          const arc = (Math.PI * 100) / 180;
          // Act 1 is the drumroll film; acts 2 and 3 use stills until their films
          // arrive. Each 100° arc is 16:9, matching the media crops.
          const video = document.createElement("video");
          video.src = DRUMROLL_VIDEO;
          video.poster = DRUMROLL_POSTER;
          video.muted = true;
          video.loop = true;
          video.playsInline = true;
          video.preload = "metadata";
          video.setAttribute("muted", "");
          video.setAttribute("playsinline", "");
          video.load();

          const videoMap = new THREE.VideoTexture(video);
          videoMap.colorSpace = THREE.SRGBColorSpace;
          bin.push(videoMap);
          const loader = new THREE.TextureLoader();
          ACTS.forEach((item, i) => {
            let map: InstanceType<typeof THREE.Texture>;
            if ("video" in item) {
              map = videoMap;
            } else {
              map = loader.load(item.image);
              map.colorSpace = THREE.SRGBColorSpace;
              bin.push(map);
            }
            const geometry = new THREE.CylinderGeometry(4, 4, 3.93, 48, 1, true, (i * Math.PI * 2) / 3 - arc / 2, arc);
            const material = new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide });
            ring.add(new THREE.Mesh(geometry, material));
            bin.push(geometry, material);
          });

          const rail = new THREE.TorusGeometry(4.15, 0.025, 8, 160);
          const railMaterial = new THREE.MeshBasicMaterial({ color: gold });
          for (const y of [-2.15, 2.15]) {
            const mesh = new THREE.Mesh(rail, railMaterial);
            mesh.rotation.x = Math.PI / 2;
            mesh.position.y = y;
            ring.add(mesh);
          }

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

          let visible = false;
          let rafId: number | null = null;
          let turn = 0;
          let targetTurn = 0;
          let lastAct = 0;
          let pointer = 0;

          const updateProgress = () => {
            const box = section.getBoundingClientRect();
            const denom = Math.max(1, box.height - window.innerHeight);
            const progress = Math.min(1, Math.max(0, -box.top / denom));
            targetTurn = progress * 2;
            const nextAct = Math.round(progress * 2);
            if (nextAct !== lastAct) {
              lastAct = nextAct;
              setAct(nextAct);
            }
          };

          const draw = (time: number) => {
            rafId = null;
            if (!visible) return;
            updateProgress();
            turn += (targetTurn - turn) * 0.08;
            ring.rotation.y = (-turn * Math.PI * 2) / 3 + pointer * 0.15;
            dust.rotation.y = time * 0.00004 - turn * 0.4;
            camera.position.y = Math.sin(time * 0.0005) * 0.15;
            renderer.render(scene, camera);
            if (!userPausedRef.current) rafId = requestAnimationFrame(draw);
          };

          const requestFrame = () => {
            if (rafId === null && visible && !userPausedRef.current) {
              rafId = requestAnimationFrame(draw);
            }
          };

          const stopLoop = () => {
            if (rafId !== null) cancelAnimationFrame(rafId);
            rafId = null;
          };

          const renderOnce = () => {
            if (!visible) return;
            updateProgress();
            turn = targetTurn;
            const now = performance.now();
            ring.rotation.y = (-turn * Math.PI * 2) / 3 + pointer * 0.15;
            dust.rotation.y = now * 0.00004 - turn * 0.4;
            camera.position.y = Math.sin(now * 0.0005) * 0.15;
            renderer.render(scene, camera);
          };

          const playVideo = () => {
            if (visible && !userPausedRef.current) video.play().catch(() => {});
          };

          desktopControlsRef.current = {
            pause: () => {
              video.pause();
              stopLoop();
              renderOnce();
            },
            play: () => {
              playVideo();
              requestFrame();
            },
          };

          const watcher = new IntersectionObserver(
            ([entry]) => {
              visible = entry.isIntersecting;
              if (visible) {
                playVideo();
                requestFrame();
              } else {
                video.pause();
                stopLoop();
              }
            },
            { threshold: 0.12 }
          );
          watcher.observe(section);

          const onPointer = (e: PointerEvent) => {
            pointer = e.clientX / window.innerWidth - 0.5;
            if (userPausedRef.current) renderOnce();
          };
          window.addEventListener("pointermove", onPointer, { passive: true });

          const onScroll = () => {
            if (userPausedRef.current) renderOnce();
          };
          window.addEventListener("scroll", onScroll, { passive: true });

          const resizer = new ResizeObserver(() => {
            const { clientWidth: w, clientHeight: h } = mount;
            if (!w || !h) return;
            renderer.setSize(w, h);
            camera.aspect = w / h;
            camera.position.z = 4 + Math.max(8.3, 8.9 / camera.aspect);
            camera.updateProjectionMatrix();
            if (userPausedRef.current) renderOnce();
          });
          resizer.observe(mount);

          if (userPausedRef.current) video.pause();

          cleanup = () => {
            stopLoop();
            resizer.disconnect();
            watcher.disconnect();
            window.removeEventListener("pointermove", onPointer);
            window.removeEventListener("scroll", onScroll);
            desktopControlsRef.current = null;
            video.pause();
            video.removeAttribute("src");
            video.load();
            bin.forEach((item) => item.dispose());
            renderer.domElement.remove();
          };
        })
        .catch(() => setFailed(true));
    };

    // Keep Three.js and the drumroll video out of the initial payload; start
    // loading only when the stage is approaching the viewport.
    startObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        startObserver?.disconnect();
        startObserver = null;
        start();
      },
      { rootMargin: "320px 0px" }
    );
    startObserver.observe(section);

    return () => {
      disposed = true;
      startObserver?.disconnect();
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

  if (flat) {
    const current = ACTS[act];
    return (
      <section
        aria-label="A day at UTOPIA"
        className="bg-[var(--stage-bg)] py-16 text-[var(--stage-ink)] sm:py-20"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid w-full grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-14">
            {/* Media */}
            <div className="lg:col-span-6">
              <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-[#161618]">
                {"video" in current ? (
                  <video
                    src={current.video}
                    poster={current.poster}
                    controls
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={current.alt}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Image
                    src={current.image}
                    alt={current.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                )}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(11,11,12,0.08) 0%, rgba(11,11,12,0.42) 100%)",
                  }}
                />
              </div>
            </div>

            {/* Copy */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.time}
                  initial={flat ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={flat ? undefined : { opacity: 0, y: -8 }}
                  transition={flat ? { duration: 0 } : { duration: 0.4, ease: MOTION_TOKENS.easings.enter }}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-highlight sm:text-[11px]">
                    {current.time}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold leading-[1.06] tracking-[-0.02em] sm:text-3xl lg:text-4xl">
                    {current.title}
                  </h2>
                  <p className="mt-3 min-h-[2.5rem] max-w-xl text-sm leading-relaxed text-[var(--stage-ink-muted)] sm:text-base">
                    {current.text}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Hero-style controls: progress line, numbered selectors, counter */}
          <div className="mt-8 sm:mt-10">
            <div className="mb-4 h-px w-full overflow-hidden bg-[var(--stage-ink)]/15">
              <div
                className="h-full origin-left bg-highlight transition-transform duration-500 ease-out motion-reduce:transition-none"
                style={{ transform: `scaleX(${(act + 1) / ACTS.length})` }}
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 sm:gap-3">
                {ACTS.map((item, i) => (
                  <button
                    key={item.time}
                    type="button"
                    onClick={() => setAct(i)}
                    aria-label={`Show act ${i + 1}: ${item.title}`}
                    aria-pressed={i === act}
                    className={cn(
                      "flex h-11 min-w-11 items-center justify-center rounded-full border px-3 font-mono text-[11px] uppercase tracking-[0.16em] transition-all",
                      i === act
                        ? "border-[var(--stage-ink)] bg-[var(--stage-ink)] text-[var(--stage-bg)]"
                        : "border-[var(--stage-border)] bg-[var(--stage-bg)]/40 text-[var(--stage-ink)]/70 hover:border-[var(--stage-ink)]/60"
                    )}
                  >
                    <span>0{i + 1}</span>
                  </button>
                ))}
                <span className="ml-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--stage-ink)]/55 sm:text-[11px]">
                  0{act + 1} / 0{ACTS.length}
                </span>
              </div>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--stage-ink)]/70 sm:inline">
                {current.location}
              </span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="A day at UTOPIA"
      className="relative h-[300svh] bg-[var(--stage-bg)] text-[var(--stage-ink)]"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[16vh] select-none whitespace-nowrap text-center font-display text-[14vw] font-extrabold uppercase leading-none text-highlight opacity-20"
        >
          {ACTS[act].mark}
        </p>
        <div ref={mountRef} aria-hidden="true" className="absolute inset-0" />
        <div className="absolute inset-x-4 bottom-24 rounded-xl border border-[var(--stage-border)] bg-[var(--stage-surface)]/95 p-5 backdrop-blur-md sm:left-10 sm:right-auto sm:max-w-sm lg:bottom-10">
          <div className="flex items-start justify-between gap-3">
            <p className="pt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-highlight">
              {ACTS[act].time}
            </p>
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? "Play drumroll film" : "Pause drumroll film"}
              title={paused ? "Play drumroll film" : "Pause drumroll film"}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--stage-border)] bg-[var(--stage-bg)]/60 text-[var(--stage-ink)] transition-colors hover:border-highlight hover:text-highlight"
            >
              {paused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">{ACTS[act].title}</h2>
            <p className="mt-2 min-h-[2.5rem] text-sm text-[var(--stage-ink-muted)]">{ACTS[act].text}</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {ACTS.map((item, i) => (
              <button
                key={item.time}
                type="button"
                onClick={() => jump(i)}
                aria-label={`Show act ${i + 1}: ${item.title}`}
                aria-pressed={i === act}
                className={`inline-flex min-h-11 items-center rounded-pill border px-3 py-2.5 text-xs font-semibold transition-colors sm:px-4 ${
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

export function AboutExperience() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const heroWrapperRef = useRef<HTMLDivElement>(null);
  const heroStickyRef = useRef<HTMLElement>(null);
  const introSectionRef = useRef<HTMLDivElement>(null);
  const introVideoRef = useRef<HTMLVideoElement>(null);
  const introUserPausedRef = useRef(false);
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();
  const noMotion = !isDesktopPointer || prefersReducedMotion;

  const [slideIdx, setSlideIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [introPlaying, setIntroPlaying] = useState(false);
  const [heroNear, setHeroNear] = useState(false);
  const [heroAutoPaused, setHeroAutoPaused] = useState(false);
  const heroAutoPausedRef = useRef(false);
  useEffect(() => {
    heroAutoPausedRef.current = heroAutoPaused;
  }, [heroAutoPaused]);

  // Hero exit progress: 0 while the hero is pinned, 1 exactly when the sticky
  // section releases. Measured from layout rects on scroll/resize rather than
  // useScroll(), because Framer Motion's native ViewTimeline acceleration
  // mis-mapped this tall target and delayed the clip-path collapse until after
  // the section had already started scrolling away.
  const heroProgress = useMotionValue(0);
  const heroSlideZoneRef = useRef(0);
  const heroInViewRef = useRef(false);
  const heroInTransitionRef = useRef(false);
  const heroLastScrollAtRef = useRef(0);
  const heroTouchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (noMotion) return;
    const wrapper = heroWrapperRef.current;
    const sticky = heroStickyRef.current;
    if (!wrapper || !sticky) return;

    const update = () => {
      const rect = wrapper.getBoundingClientRect();
      const pinDistance = rect.height - sticky.offsetHeight;
      const progress = pinDistance > 0 ? -rect.top / pinDistance : 0;
      const clamped = Math.min(1, Math.max(0, progress));
      heroProgress.set(clamped);
      heroLastScrollAtRef.current = performance.now();
      heroInTransitionRef.current = clamped >= HERO_SLIDE_SPAN;

      // While pinned, scroll position selects a slide so the panel sits and
      // steps 1 → 2 → 3 instead of collapsing the moment it arrives.
      if (clamped < HERO_SLIDE_SPAN) {
        const zone = Math.min(
          HERO_SLIDES.length - 1,
          Math.floor((clamped / HERO_SLIDE_SPAN) * HERO_SLIDES.length)
        );
        if (zone !== heroSlideZoneRef.current) {
          heroSlideZoneRef.current = zone;
          setSlideIdx(zone);
        }
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [heroProgress, noMotion]);

  // Only auto-advance while the pinned hero is actually on screen.
  useEffect(() => {
    const sticky = heroStickyRef.current;
    if (!sticky) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        heroInViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.35 }
    );
    observer.observe(sticky);
    return () => observer.disconnect();
  }, []);

  const heroClipPath = useTransform(
    heroProgress,
    [0, HERO_SLIDE_SPAN, 0.76, 0.9, 1],
    [
      "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      "polygon(12% 0%, 88% 0%, 50% 92%, 50% 92%)",
      "polygon(34% 18%, 66% 18%, 50% 68%, 50% 68%)",
      "polygon(50% 44%, 50% 44%, 50% 44%, 50% 44%)",
    ]
  );
  const heroMediaScale = useTransform(heroProgress, [0, HERO_SLIDE_SPAN, 1], [1, 1, 1.18]);
  const heroContentOpacity = useTransform(
    heroProgress,
    [0, HERO_SLIDE_SPAN, 0.82],
    [1, 1, 0]
  );
  const heroContentScale = useTransform(heroProgress, [0, HERO_SLIDE_SPAN, 1], [1, 1, 0.94]);

  const { scrollYProgress: introVideoScrollProgress } = useScroll({
    target: introSectionRef,
    offset: ["start start", "end start"],
  });

  const introClipPath = useTransform(
    introVideoScrollProgress,
    [0, 0.16, 0.34, 0.48],
    [
      "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      "polygon(12% 0%, 88% 0%, 50% 92%, 50% 92%)",
      "polygon(34% 18%, 66% 18%, 50% 68%, 50% 68%)",
      "polygon(50% 44%, 50% 44%, 50% 44%, 50% 44%)",
    ]
  );

  // Play the intro film only while it is on screen. Reduced-motion visitors
  // see the poster and can opt in with the control if they want the motion.
  useEffect(() => {
    const section = introSectionRef.current;
    const video = introVideoRef.current;
    if (!section || !video) return;

    let inView = false;
    const tryPlay = () => {
      if (prefersReducedMotion || introUserPausedRef.current) return;
      if (inView) void video.play().catch(() => {});
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) tryPlay();
        else video.pause();
      },
      { threshold: 0.35 }
    );
    observer.observe(section);

    const onPlay = () => setIntroPlaying(true);
    const onPause = () => setIntroPlaying(false);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);

    return () => {
      observer.disconnect();
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.pause();
    };
  }, [prefersReducedMotion]);

  const toggleIntroPlayback = () => {
    const video = introVideoRef.current;
    if (!video) return;
    if (video.paused) {
      introUserPausedRef.current = false;
      void video.play().catch(() => {});
    } else {
      introUserPausedRef.current = true;
      video.pause();
    }
  };

  // Auto-advance the slideshow only while the pinned hero is visible, the
  // user has stopped scrolling, and the triangle collapse has not started.
  useEffect(() => {
    if (noMotion) return;
    const timer = window.setInterval(() => {
      if (heroAutoPausedRef.current) return;
      if (!heroInViewRef.current || heroInTransitionRef.current) return;
      if (performance.now() - heroLastScrollAtRef.current < 1400) return;
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [noMotion]);

  // Manual pause/resume of the hero slideshow auto-advance (for visitors
  // who read slowly and want to stay on a slide).
  const toggleHeroAutoPaused = () => {
    setHeroAutoPaused((prev) => !prev);
  };

  // Warm the upcoming slide image only once the slideshow is approaching the
  // viewport, so the initial page load stays focused on the intro film.
  useEffect(() => {
    const wrapper = heroWrapperRef.current;
    if (!wrapper) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setHeroNear(true);
        observer.disconnect();
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!heroNear) return;
    const next = HERO_SLIDES[(slideIdx + 1) % HERO_SLIDES.length];
    const img = new window.Image();
    img.src = next.image;
    return () => {
      img.src = "";
    };
  }, [slideIdx, heroNear]);

  useEffect(() => {
    if (noMotion || !headlineRef.current) return;
    const split = splitReveal(headlineRef.current, { duration: 0.85, stagger: 0.045 });
    return () => {
      split?.revert();
    };
  }, [noMotion]);

  const currentSlide = HERO_SLIDES[slideIdx];

  // Selector buttons scroll to that slide's slot in the pinned range so the
  // scroll-driven state and the displayed slide stay in sync. Under reduced
  // motion the section is not pinned, so just switch the slide directly.
  const jumpToHeroSlide = (index: number) => {
    const wrapper = heroWrapperRef.current;
    const sticky = heroStickyRef.current;
    const pinDistance =
      wrapper && sticky ? wrapper.offsetHeight - sticky.offsetHeight : 0;
    if (noMotion || !wrapper || !sticky || pinDistance <= 0) {
      setSlideIdx(index);
      return;
    }
    const top = wrapper.getBoundingClientRect().top + window.scrollY;
    const target =
      top + ((index + 0.5) / HERO_SLIDES.length) * HERO_SLIDE_SPAN * pinDistance;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  const onHeroTouchStart = (event: TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    heroTouchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const onHeroTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const start = heroTouchStartRef.current;
    heroTouchStartRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    // Ignore vertical scrolls and taps; only act on a deliberate swipe.
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    const next =
      (slideIdx + (dx < 0 ? 1 : -1) + HERO_SLIDES.length) % HERO_SLIDES.length;
    jumpToHeroSlide(next);
  };

  return (
    <div className="overflow-x-clip bg-bg">
      <RouteIntro variant="focus-pull" chapterCode="01b" label="Living Chronicle" />

      {/* ================================================================= */}
      {/* 1. INTRO VIDEO SECTION (full-width background video)            */}
      {/* ================================================================= */}
      <div
        ref={introSectionRef}
        className={cn(
          "relative bg-[#0B0B0C]",
          noMotion ? "h-auto" : "h-[155svh]"
        )}
      >
        <section
          className={cn(
            "w-full overflow-hidden bg-[#0B0B0C]",
            noMotion ? "relative min-h-[58svh]" : "sticky top-0 h-[100svh]"
          )}
        >
          <motion.div
            style={noMotion ? undefined : { clipPath: introClipPath }}
            className="relative flex h-full min-h-[58svh] w-full flex-col justify-between overflow-hidden bg-[#0B0B0C] will-change-[clip-path]"
          >
            <video
              ref={introVideoRef}
              src="/videos/intro.mp4"
              poster="/videos/intro-poster.jpg"
              preload={prefersReducedMotion ? "none" : "metadata"}
              className="absolute inset-0 h-full w-full object-cover"
              muted
              loop
              playsInline
              aria-hidden="true"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(11,11,12,0.55) 0%, rgba(11,11,12,0.08) 30%, rgba(11,11,12,0.45) 68%, rgba(11,11,12,0.94) 100%)",
              }}
            />
            <button
              type="button"
              onClick={toggleIntroPlayback}
              aria-label={introPlaying ? "Pause background film" : "Play background film"}
              title={introPlaying ? "Pause background film" : "Play background film"}
              className="absolute right-4 top-20 z-20 inline-flex h-11 w-11 items-center justify-center gap-2 rounded-full border border-[#F5F4F0]/25 bg-[#0B0B0C]/45 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F4F0]/85 backdrop-blur-sm transition-colors hover:border-highlight hover:text-highlight sm:right-8 sm:top-24 sm:w-auto sm:px-3.5 lg:right-12"
            >
              {introPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{introPlaying ? "Pause film" : "Play film"}</span>
            </button>
            {/* Scroll-to-content anchor (kept per request) */}
            <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-4 pb-6 pt-24 sm:px-8 sm:pb-8 lg:px-12 lg:pb-10">
              <a
                href="#chronicle"
                className="group inline-flex items-center gap-1.5 rounded-full border border-[#F5F4F0]/25 bg-[#0B0B0C]/35 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F4F0]/85 backdrop-blur-sm transition-colors hover:border-highlight hover:text-highlight sm:absolute sm:bottom-8 sm:right-8 lg:bottom-10 lg:right-12"
              >
                Scroll to explore
                <ArrowDown aria-hidden="true" className="h-3 w-3 animate-bounce motion-reduce:animate-none" />
              </a>
            </div>
          </motion.div>
        </section>
      </div>

      {/* ================================================================= */}
      {/* 2. EDITORIAL CHRONICLE (institution, facts, festival snapshot)    */}
      {/* ================================================================= */}
      <section id="chronicle" className="relative z-10 bg-bg py-16 text-[#141414] sm:py-24 lg:py-28">
        <ScrollReveal className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
          <h2
            ref={headlineRef}
            className="max-w-6xl text-center font-display font-bold leading-[0.98] tracking-[-0.04em] text-[#141414] md:text-left"
            style={{ fontSize: "clamp(2.1rem, 5.1vw, 4.75rem)" }}
          >
            {SITE_CONFIG.name}, the annual cultural program of MCKV Institute of Engineering uniting students across two electric winter days.
          </h2>

          <div className="mt-14 border-t border-[#141414]/15 pt-10" id="institutional-logos">
            <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  Presented by MCKV Institute of Engineering
                </p>
                <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[#141414] sm:text-2xl">
                  Institutional Backing &amp; Festival Organizers
                </h3>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[#141414]/70">
                Hosted under the aegis of MCKV Institute of Engineering, Liluah, Howrah, with academic approvals and cultural heritage.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-start justify-center gap-x-10 gap-y-10 sm:gap-x-16 lg:gap-x-24">
              {[
                { name: "MCKV Institute of Engineering", src: "/images/logos/mckvie.png", width: 256, height: 247, border: "border-[#2B4C7E]/55 hover:border-[#2B4C7E]" },
                { name: "AICTE Approved", src: "/images/logos/aicte.png", width: 256, height: 256, border: "border-[#C08A1E]/60 hover:border-[#C08A1E]" },
                { name: "NAAC Accredited", src: "/images/logos/naac.png", width: 236, height: 154, border: "border-[#A8322A]/55 hover:border-[#A8322A]" },
              ].map((logo, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2">
                  <div
                    className={cn(
                      "flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-2 bg-surface-elevated p-3 shadow-[0_10px_30px_rgba(20,20,20,0.12)] ring-1 ring-[#141414]/10 transition-colors duration-300",
                      logo.border
                    )}
                  >
                    <Image
                      src={logo.src}
                      alt={logo.name}
                      width={logo.width}
                      height={logo.height}
                      sizes="200px"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <p className="max-w-[10rem] text-center font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                    {logo.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-10 border-t border-[#141414]/15 pt-10 text-center md:grid-cols-12 md:text-left">
            <div className="md:col-span-3">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#141414]/70">
                {SITE_CONFIG.about.eyebrow}
              </p>
            </div>

            <div className="space-y-5 text-sm leading-relaxed text-[#141414]/80 sm:text-base md:col-span-6">
              <p>{SITE_CONFIG.about.body}</p>
              <p>
                Our conviction: an annual cultural program holds a rhythm of its own—built from morning processions, hand-painted banners, dusk performances, and floodlit stage showcases.
              </p>
              <p>
                Across the two days, the program brings together four on-stage competitions — Octet (singing), Flight of Feet (dance, including a Group Dance showcase), L&apos;Allure (fashion show) and Band Performance — and three off-stage competitions, Raw and Relish (non-fire cooking), Fandom Forge (cosplay) and Scrap Culture (art from waste). Three headline live acts — a guest artist, a musical band and a DJ night — are part of the line-up.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#141414]/70">
                Festival facts
              </p>
              <div className="mt-4">
                {[
                  { label: "When", value: SITE_CONFIG.dateLabel, href: "/schedule" },
                  { label: "Where", value: SITE_CONFIG.venueShort, href: SITE_CONFIG.mapsUrl },
                  { label: "Hosted by", value: SITE_CONFIG.hostInstitute, href: SITE_CONFIG.collegeWebsiteUrl },
                  { label: "Reach us", value: SITE_CONFIG.contactEmail, href: `mailto:${SITE_CONFIG.contactEmail}` },
                ].map((fact) => {
                  const linkClass =
                    "break-all text-sm font-medium text-[#141414] underline decoration-[#141414]/25 underline-offset-4 transition-colors hover:text-accent";
                  return (
                    <div key={fact.label} className="border-t border-[#141414]/15 py-3 first:border-t-0 first:pt-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">{fact.label}</p>
                      <p className="mt-1 break-all text-sm font-medium text-[#141414]">
                        {fact.href.startsWith("/") ? (
                          <TransitionLink href={fact.href} className={linkClass}>
                            {fact.value}
                          </TransitionLink>
                        ) : fact.href.startsWith("mailto:") ? (
                          <a href={fact.href} className={linkClass}>
                            {fact.value}
                          </a>
                        ) : (
                          <a href={fact.href} {...EXTERNAL_LINK_PROPS} className={linkClass}>
                            {fact.value}
                          </a>
                        )}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ================================================================= */}
      {/* 3. ACTS STAGE (drumroll + stills; desktop 3D / flat fallback)     */}
      {/* ================================================================= */}
      <div id="acts-stage">
        <AboutActs />
      </div>

      {/* ================================================================= */}
      {/* 4. HIGHLIGHTS SLIDESHOW (split lockup + selectors)                */}
      {/* ================================================================= */}
      <div
        ref={heroWrapperRef}
        className={cn(
          "relative bg-bg",
          noMotion ? "h-auto" : "h-[300svh]"
        )}
      >
        <section
          ref={heroStickyRef}
          onTouchStart={onHeroTouchStart}
          onTouchEnd={onHeroTouchEnd}
          role="region"
          aria-roledescription="carousel"
          aria-label="UTOPIA highlights"
          className={cn(
            "flex w-full flex-col justify-between overflow-hidden bg-bg text-[#F5F4F0]",
            noMotion ? "relative h-auto" : "sticky top-0 h-[100svh] [@media(min-height:640px)]:min-h-[640px]"
          )}
        >
          <motion.div
            style={noMotion ? undefined : { clipPath: heroClipPath }}
            className="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0B0C] will-change-[clip-path]"
          >
            {/* Top spacer for floating transparent navbar */}
            <div className="relative z-10 h-14 shrink-0 sm:h-20" />

            {/* Split lockup: media left, copy right */}
            <motion.div
              style={
                noMotion
                  ? undefined
                  : { opacity: heroContentOpacity, scale: heroContentScale }
              }
              className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 items-center px-4 py-6 sm:px-8 sm:py-8 lg:px-12"
            >
              <div className="grid w-full grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-14">
                {/* Left media */}
                <div className="lg:col-span-6">
                  <motion.div
                    style={noMotion ? undefined : { scale: heroMediaScale }}
                    className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#161618] will-change-transform lg:aspect-[4/3] lg:max-h-[56svh]"
                  >
                    <AnimatePresence mode="sync">
                      <motion.div
                        key={currentSlide.id}
                        initial={noMotion ? false : { opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={noMotion ? undefined : { opacity: 0 }}
                        transition={noMotion ? { duration: 0 } : { duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={currentSlide.image}
                          alt={currentSlide.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(11,11,12,0.10) 0%, rgba(11,11,12,0.42) 100%)",
                          }}
                        />
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>
                </div>

                {/* Right copy */}
                <div className="text-center lg:col-span-6 lg:text-left">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlide.id}
                      initial={noMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={noMotion ? undefined : { opacity: 0, y: -10 }}
                      transition={noMotion ? { duration: 0 } : { duration: 0.45, ease: MOTION_TOKENS.easings.enter }}
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-highlight sm:text-[11px]">
                        {currentSlide.eyebrow}
                      </p>
                      <h2 className="mt-3 font-display text-2xl font-bold leading-[1.06] tracking-[-0.02em] text-[#F5F4F0] sm:text-4xl lg:text-5xl">
                        {currentSlide.title}
                      </h2>
                      {currentSlide.body ? (
                        <p className="mt-4 max-w-xl whitespace-pre-line text-sm leading-relaxed text-[#F5F4F0]/75 sm:mt-5 sm:text-base lg:leading-[1.65]">
                          {currentSlide.body}
                        </p>
                      ) : null}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* Bottom Bar: slide selectors, counter, progress + location */}
            <motion.div
              style={
                noMotion
                  ? undefined
                  : { opacity: heroContentOpacity, scale: heroContentScale }
              }
              className="relative z-10 mx-auto flex w-full max-w-[1400px] shrink-0 flex-col px-4 pb-8 sm:px-8 sm:pb-10 lg:px-12"
            >
              <div className="mb-4 h-px w-full overflow-hidden bg-[#F5F4F0]/15">
                <div
                  className="h-full origin-left bg-highlight transition-transform duration-500 ease-out motion-reduce:transition-none"
                  style={{
                    transform: `scaleX(${(slideIdx + 1) / HERO_SLIDES.length})`,
                  }}
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 sm:gap-3">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => jumpToHeroSlide(idx)}
                      aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                      aria-pressed={idx === slideIdx}
                      className={cn(
                        "flex h-11 min-w-11 items-center justify-center rounded-full border px-3 font-mono text-[11px] uppercase tracking-[0.16em] transition-all",
                        idx === slideIdx
                          ? "border-[#F5F4F0] bg-[#F5F4F0] text-[#0B0B0C]"
                          : "border-[#F5F4F0]/30 bg-[#0B0B0C]/40 text-[#F5F4F0]/75 hover:border-[#F5F4F0]/70"
                      )}
                    >
                      <span>0{idx + 1}</span>
                    </button>
                  ))}
                  <span className="ml-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F4F0]/55 sm:text-[11px]">
                    0{slideIdx + 1} / 0{HERO_SLIDES.length}
                  </span>
                  {!noMotion && (
                    <button
                      type="button"
                      onClick={toggleHeroAutoPaused}
                      aria-pressed={heroAutoPaused}
                      aria-label={
                        heroAutoPaused
                          ? "Resume hero slideshow"
                          : "Pause hero slideshow"
                      }
                      className="ml-1 inline-flex h-9 items-center justify-center rounded-full border border-[#F5F4F0]/30 bg-[#0B0B0C]/40 px-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5F4F0]/70 transition-colors hover:border-[#F5F4F0]/70"
                    >
                      {heroAutoPaused ? "Resume" : "Pause"}
                    </button>
                  )}
                </div>

                <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F4F0]/70 sm:inline">
                  {currentSlide.location}
                </span>
              </div>
            </motion.div>
          </motion.div>
        </section>
      </div>

      {/* ================================================================= */}
      {/* 5. COMPACT FAQ SECTION AT END OF ABOUT PAGE                       */}
      {/* ================================================================= */}
      <section
        aria-label="Frequently Asked Questions"
        className={cn(
          "border-t border-[#141414]/15 bg-bg py-14 text-[#141414] sm:py-20",
          // Slide the FAQ sheet up over the tail of the pinned hero so it is
          // already entering as the clip-path triangle finishes collapsing,
          // instead of leaving a blank cream viewport to scroll through.
          !noMotion && "relative z-10 -mt-[40svh]"
        )}
      >
        <div className="mx-auto grid max-w-[1400px] gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="text-center lg:col-span-4 lg:text-left">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              Quick Answers
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141414] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#141414]/15 border-y border-[#141414]/15 lg:col-span-8">
            {ABOUT_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.id}>
                  <button
                    id={`faq-trigger-${item.id}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-accent"
                  >
                    <span className="font-display text-lg font-semibold tracking-tight sm:text-xl">
                      {item.q}
                    </span>
                    <Plus
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-4 shrink-0 text-accent transition-transform duration-200",
                        isOpen && "rotate-45"
                      )}
                    />
                  </button>
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${item.id}`}
                    hidden={!isOpen}
                  >
                    <p className="max-w-2xl pb-5 text-sm leading-relaxed text-[#141414]/75 sm:text-base">
                      {item.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
