"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/site/Reveal";
import { SITE_CONFIG, type HighlightStat } from "@/data/site";

function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function StatsBand() {
  const stats = SITE_CONFIG.stats as readonly HighlightStat[];

  return (
    <section className="border-y border-foreground/10 px-6 py-24 md:px-10 md:py-32">
      <dl className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal key={stat.id} delay={index * 0.08}>
            <div className="flex flex-col gap-4 border-t border-foreground/20 pt-6">
              <dt className="font-body text-xs uppercase tracking-[0.18em] text-jade">{stat.label}</dt>
              <dd className="font-display text-[clamp(3rem,7vw,6rem)] leading-none text-foreground">
                <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </dd>
              <p className="text-sm text-foreground/60">{stat.detail}</p>
            </div>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
