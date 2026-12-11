"use client";

import { useEffect, useRef, useState } from "react";
import { SPONSOR_STATS } from "@/data/sponsors";
import styles from "./SponsorsExperience.module.css";

const formatter = new Intl.NumberFormat("en-IN");

export function SponsorReach() {
  const statsRef = useRef<HTMLDListElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const stats = statsRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!stats || motion.matches || !("IntersectionObserver" in window)) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.35) return;
      observer.disconnect();
      if (motion.matches) return;

      const start = performance.now();
      setProgress(0);
      function count(timestamp: number) {
        const fraction = Math.min(Math.max((timestamp - start) / 1200, 0), 1);
        setProgress(1 - (1 - fraction) ** 2);
        if (fraction < 1) frame = requestAnimationFrame(count);
      }
      frame = requestAnimationFrame(count);
    }, { threshold: 0.35 });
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
              <span aria-hidden="true">{formatter.format(Math.floor(value * progress))}{suffix}</span>
              <span className="sr-only">{formatter.format(value)}{suffix}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
