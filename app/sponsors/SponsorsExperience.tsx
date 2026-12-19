"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type UIEvent } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Circle,
  Crown,
  Footprints,
  Gem,
  Guitar,
  Mic2,
  Pause,
  Play,
  Recycle,
  Shirt,
  Sparkles,
  Theater,
  Utensils,
} from "lucide-react";
import {
  MAIN_SPONSOR_EVENTS,
  SIDE_SPONSOR_EVENTS,
  SPONSOR_STATS,
  SPONSOR_TIERS,
} from "@/data/site";
import styles from "./SponsorsExperience.module.css";

const formatter = new Intl.NumberFormat("en-IN");
const AUTO_ADVANCE_MS = 10_000;
const tierIcons = {
  "title-program": Crown,
  "associate-title-program": Award,
  platinum: Gem,
  gold: Sparkles,
  silver: Circle,
};
const mainEventIcons = { fashion: Shirt, flight: Footprints, octet: Mic2, band: Guitar };
const sideEventIcons = {
  "raw-and-relish": Utensils,
  "fandom-forge": Theater,
  "scrap-culture": Recycle,
};

function SponsorReach() {
  const statsRef = useRef<HTMLDListElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const stats = statsRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    if (!stats || motion.matches || !desktop.matches || !("IntersectionObserver" in window)) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.35) return;
        observer.disconnect();
        if (motion.matches || !desktop.matches) return;

        const start = performance.now();
        setProgress(0);
        function count(timestamp: number) {
          const fraction = Math.min(Math.max((timestamp - start) / 1200, 0), 1);
          setProgress(1 - (1 - fraction) ** 2);
          if (fraction < 1) frame = requestAnimationFrame(count);
        }
        frame = requestAnimationFrame(count);
      },
      { threshold: 0.35 }
    );
    observer.observe(stats);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div id="festival-reach" className={styles.reach}>
      <dl ref={statsRef} className={styles.shell} aria-label="Festival reach">
        {SPONSOR_STATS.map(({ id, value, suffix, label }) => (
          <div key={id}>
            <dt>{label}</dt>
            <dd>
              <span aria-hidden="true">
                {formatter.format(Math.floor(value * progress))}
                {suffix}
              </span>
              <span className="sr-only">
                {formatter.format(value)}
                {suffix}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function SponsorEventCarousel() {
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
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const syncMotion = () => setMotionAllowed(!motion.matches && desktop.matches);
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncMotion();
    syncVisibility();
    motion.addEventListener("change", syncMotion);
    desktop.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);

    const viewport = track.current;
    const observer =
      typeof IntersectionObserver === "function"
        ? new IntersectionObserver(
            ([entry]) => setInView(entry.intersectionRatio >= 0.35),
            { threshold: 0.35 }
          )
        : null;
    if (viewport && observer) observer.observe(viewport);
    else setInView(true);

    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", syncMotion);
      desktop.removeEventListener("change", syncMotion);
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
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setHovered(false);
      }}
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) setRotationOverride(false);
      }}
    >
      <div className={styles.carouselHeader}>
        <p className={styles.eyebrow}>
          <span /> Main events
        </p>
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
          const Icon = mainEventIcons[event.id];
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
                <p className={styles.eyebrow}>
                  <Icon size={17} aria-hidden="true" /> {event.type}
                </p>
                <h3>{event.name}</h3>
                <p>{event.description}</p>
              </div>
            </article>
          );
        })}
      </div>

      <div className={styles.eventChoices} role="group" aria-label="Choose a main event">
        {MAIN_SPONSOR_EVENTS.map((event, index) => {
          const Icon = mainEventIcons[event.id];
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

function SponsorTierGroup({
  group,
  title,
}: {
  group: (typeof SPONSOR_TIERS)[number]["group"];
  title: string;
}) {
  return (
    <section className={styles.tierGroup} id={`${group}-tiers`} aria-labelledby={`${group}-tiers-title`}>
      <h3 id={`${group}-tiers-title`} className={styles.tierGroupTitle}>{title}</h3>
      <div className={`${styles.tiers} ${group === "program" ? styles.programTiers : ""}`}>
        {SPONSOR_TIERS.filter((tier) => tier.group === group).map((tier) => {
          const Icon = tierIcons[tier.id];
          return (
            <article key={tier.id} className={styles.tier} data-tier={tier.id}>
              <div className={styles.tierHeader}>
                <div className={styles.tierIcon}>
                  <Icon aria-hidden="true" size={24} strokeWidth={1.5} />
                </div>
                <h4>{tier.title}</h4>
              </div>
              <ul className={styles.benefits}>
                {tier.benefits.map((benefit) => (
                  <li key={benefit}>
                    <Check size={16} aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <Link href={`/sponsors/payment/${tier.id}`} className={styles.tierButton}>
                Select {tier.name} <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function SponsorsExperience() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="sponsors-title">
        <div className={styles.heroArt}>
          <Image src="/gallery/7.svg" alt="" fill priority sizes="(min-width: 880px) 65vw, 100vw" />
        </div>
        <div className={`${styles.shell} ${styles.heroCopy}`}>
          <p className={styles.eyebrow}>
            <span /> UTOPIA 2027 · Sponsorship
          </p>
          <h1 id="sponsors-title">
            Put your brand
            <br className={styles.heroBreak} /> <em> in the spotlight.</em>
          </h1>
          <div className={styles.actions}>
            <a className={styles.goldButton} href="#sponsor-tiers">
              Explore festival packages <ArrowDown aria-hidden="true" size={17} />
            </a>
            <a className={styles.lightLink} href="#event-sponsorship">
              Discover event partnerships <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
        </div>
      </section>

      <SponsorReach />

      <section
        className={`${styles.section} ${styles.packageSection}`}
        id="sponsor-tiers"
        aria-labelledby="sponsor-tiers-title"
        tabIndex={-1}
      >
        <div className={styles.shell}>
          <header className={`${styles.sectionHeading} ${styles.tierHeading}`}>
            <p className={styles.eyebrow}>
              <span /> Festival sponsorship
            </p>
            <h2 id="sponsor-tiers-title">Festival partnership packages</h2>
          </header>

          <SponsorTierGroup group="program" title="Program sponsorship" />
          <SponsorTierGroup group="event" title="Event sponsorship tiers" />
        </div>
      </section>

      <aside className={styles.eventBridge} aria-label="Another sponsorship option">
        <div className={`${styles.shell} ${styles.eventBridgeInner}`}>
          <p>Looking for a better fit for your brand?</p>
          <a href="#event-sponsorship">
            Explore event sponsorship <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
      </aside>

      <section
        className={`${styles.section} ${styles.events}`}
        id="event-sponsorship"
        aria-labelledby="event-sponsors-title"
      >
        <div className={styles.shell}>
          <header className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>
                <span /> Event sponsorship
              </p>
              <h2 id="event-sponsors-title">Find the right event for your brand</h2>
            </div>
            <p>
              Explore the main events, from the runway to the live stage, and find an audience that
              shares your interests.
            </p>
          </header>
          <SponsorEventCarousel />

          <div className={styles.sideEvents}>
            <h3 className={styles.eyebrow}>Side events</h3>
            <ul className={styles.eventList}>
              {SIDE_SPONSOR_EVENTS.map((event) => {
                const Icon = sideEventIcons[event.id];
                return (
                  <li key={event.id}>
                    <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                    <div>
                      <h4>{event.name}</h4>
                      <p>{event.type}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className={styles.actions}>
            <Link href="/contact" className={styles.goldButton}>
              Discuss an event partnership <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
