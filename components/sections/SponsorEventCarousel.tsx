"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type UIEvent } from "react";
import { ArrowLeft, ArrowRight, Footprints, Guitar, Mic2, Pause, Play, Shirt } from "lucide-react";
import { MAIN_SPONSOR_EVENTS } from "@/data/sponsors";
import styles from "./SponsorsExperience.module.css";

const AUTO_ADVANCE_MS = 10_000;
const icons = { fashion: Shirt, flight: Footprints, octet: Mic2, band: Guitar };

export function SponsorEventCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotationOverride, setRotationOverride] = useState<boolean | null>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const eventCount = MAIN_SPONSOR_EVENTS.length;
  const autoPlay = rotationOverride ?? motionAllowed;
  const rotating = autoPlay && inView && pageVisible && !hovered;

  const goTo = useCallback((index: number, behavior: ScrollBehavior = "auto") => {
    const viewport = track.current;
    if (!viewport) return;
    viewport.scrollTo({ left: viewport.clientWidth * index, behavior });
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setMotionAllowed(!media.matches);
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncMotion();
    syncVisibility();
    media.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);

    // Use the slide as the visibility target so the controls can sit below the fold.
    const viewport = track.current;
    const observer = typeof IntersectionObserver === "function"
      ? new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= 0.35), { threshold: 0.35 })
      : null;
    if (viewport && observer) observer.observe(viewport);
    else setInView(true);

    return () => {
      observer?.disconnect();
      media.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => {
      const next = (activeIndex + 1) % eventCount;
      goTo(next, next === 0 ? "instant" : "auto");
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, eventCount, goTo, rotating]);

  function step(direction: -1 | 1) {
    const index = activeIndex + direction;
    if (index < 0 || index >= eventCount) {
      goTo((index + eventCount) % eventCount, "instant");
    } else {
      goTo(index);
    }
  }

  function syncSlide({ currentTarget }: UIEvent<HTMLDivElement>) {
    if (!currentTarget.clientWidth) return;
    const index = Math.round(currentTarget.scrollLeft / currentTarget.clientWidth);
    setActiveIndex(Math.min(eventCount - 1, Math.max(0, index)));
  }

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label="Main events"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
      onFocusCapture={(event) => { if (event.target.matches(":focus-visible")) setRotationOverride(false); }}
    >
      <div className={styles.carouselHeader}>
        <p className={styles.eyebrow}><span /> Main events</p>
        <div className={styles.carouselArrows}>
          <button
            type="button"
            aria-label={autoPlay ? "Pause autoplay" : "Start autoplay"}
            title={autoPlay ? "Pause autoplay" : "Start autoplay"}
            onClick={() => setRotationOverride(!autoPlay)}
          >
            {autoPlay ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
          </button>
          <button type="button" aria-label="Previous event" onClick={() => step(-1)}>
            <ArrowLeft size={19} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next event" onClick={() => step(1)}>
            <ArrowRight size={19} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="main-event-slides" className={styles.carouselTrack} ref={track} onScroll={syncSlide}>
        {MAIN_SPONSOR_EVENTS.map((event, index) => {
          const Icon = icons[event.id];
          return (
            <article
              key={event.id}
              className={styles.feature}
              data-event={event.id}
              aria-label={`${index + 1} of ${eventCount}`}
              aria-hidden={index !== activeIndex}
              aria-roledescription="slide"
            >
              <div className={styles.featureArt}>
                <Image src={event.image} alt="" fill sizes="(min-width: 768px) 53vw, 100vw" />
              </div>
              <div className={styles.featureCopy}>
                <p className={styles.eyebrow}><Icon size={17} aria-hidden="true" /> {event.type}</p>
                <h3>{event.name}</h3>
                <p>{event.description}</p>
              </div>
            </article>
          );
        })}
      </div>

      <div className={styles.eventChoices} role="group" aria-label="Choose a main event">
        {MAIN_SPONSOR_EVENTS.map((event, index) => {
          const Icon = icons[event.id];
          return (
            <button
              key={event.id}
              type="button"
              aria-pressed={index === activeIndex}
              aria-controls="main-event-slides"
              onClick={() => goTo(index)}
            >
              <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
              <span className={styles.eventChoiceLabel}>
                <span>{event.name}</span>
                <small>{event.type}</small>
              </span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live={rotating ? "off" : "polite"}>
        {MAIN_SPONSOR_EVENTS[activeIndex].name}, event {activeIndex + 1} of {eventCount}
      </p>
    </div>
  );
}
