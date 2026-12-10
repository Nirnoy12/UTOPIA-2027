"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";

const WORDMARK = "UTOPIA".split("");

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-foreground/10 px-6 pb-8 pt-24 md:px-10">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex max-w-md flex-col gap-4">
          <p className="font-display text-xl uppercase leading-tight">
            Culture, music and movement from <span className="text-ember">forty-five colleges</span>.
          </p>
          <p className="text-sm text-foreground/60">{SITE_CONFIG.venue}</p>
          <p className="text-sm text-foreground/60">Tentative: 29–30 January 2027</p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-3">
          <span className="font-body text-xs uppercase tracking-[0.2em] text-jade">Explore</span>
          {SITE_CONFIG.navItems.map((item) => (
            <Link key={item.href} href={item.href} data-cursor="action" className="w-fit text-foreground/80 transition-colors hover:text-ember">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <span className="font-body text-xs uppercase tracking-[0.2em] text-jade">Partner</span>
          <a href={SPONSOR_FORM_URL} target="_blank" rel="noopener noreferrer" data-cursor="action" className="w-fit text-foreground/80 transition-colors hover:text-ember">
            Become a sponsor
          </a>
          <a href={SITE_CONFIG.brochureUrl} data-cursor="action" className="w-fit text-foreground/80 transition-colors hover:text-ember">
            Download brochure
          </a>
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} data-cursor="action" className="w-fit break-all text-foreground/80 transition-colors hover:text-ember">
            {SITE_CONFIG.contactEmail}
          </a>
          {SITE_CONFIG.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="action"
              className="w-fit text-foreground/60 transition-colors hover:text-jade"
            >
              {social.label} · {social.handle}
            </a>
          ))}
        </div>
      </div>

      <motion.p
        aria-hidden
        className="mt-20 flex select-none font-display text-[clamp(3.5rem,19vw,19rem)] uppercase leading-[0.8] tracking-tight"
      >
        {WORDMARK.map((letter, index) => (
          <motion.span
            key={`${letter}-${index}`}
            className="inline-block"
            whileHover={{ y: -14, color: "#6FE0C2" }}
            transition={{ type: "spring", stiffness: 400, damping: 14 }}
            data-cursor="action"
          >
            {letter}
          </motion.span>
        ))}
        <span className="text-ember">27</span>
      </motion.p>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/10 pt-6 text-xs uppercase tracking-[0.16em] text-foreground/50">
        <span>© 2027 UTOPIA Cultural Fest · Placeholder campus</span>
        <a href="#main" data-cursor="action" className="transition-colors hover:text-jade">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
