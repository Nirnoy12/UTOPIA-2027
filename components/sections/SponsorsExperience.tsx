import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, Circle, Gem,
  Recycle, Sparkles, Theater, Utensils,
} from "lucide-react";
import { SIDE_SPONSOR_EVENTS, SPONSOR_TIERS } from "@/data/sponsors";
import { SponsorEventCarousel } from "./SponsorEventCarousel";
import { SponsorReach } from "./SponsorReach";
import styles from "./SponsorsExperience.module.css";

const tierIcons = { platinum: Gem, gold: Sparkles, silver: Circle };
const eventIcons = {
  "raw-and-relish": Utensils,
  "fandom-forge": Theater,
  "scrap-culture": Recycle,
};

export function SponsorsExperience() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="sponsors-title">
        <div className={styles.heroArt}>
          <Image
            src="/images/art/sponsor-stage.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 880px) 65vw, 100vw"
          />
        </div>
        <div className={`${styles.shell} ${styles.heroCopy}`}>
          <p className={styles.eyebrow}><span /> UTOPIA 2027 · Sponsorship</p>
          <h1 id="sponsors-title">Put your brand<br className={styles.heroBreak} /> <em> in the spotlight.</em></h1>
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

      <section className={`${styles.section} ${styles.packageSection}`} id="sponsor-tiers" aria-labelledby="sponsor-tiers-title" tabIndex={-1}>
        <div className={styles.shell}>
          <header className={`${styles.sectionHeading} ${styles.tierHeading}`}>
            <p className={styles.eyebrow}><span /> Festival sponsorship</p>
            <h2 id="sponsor-tiers-title">Festival partnership packages</h2>
          </header>

          <div className={styles.tiers}>
            {SPONSOR_TIERS.map((tier) => {
              const Icon = tierIcons[tier.id];
              return (
                <article key={tier.id} className={styles.tier} data-tier={tier.id}>
                  <div className={styles.tierIcon}><Icon aria-hidden="true" size={24} strokeWidth={1.5} /></div>
                  <h3>{tier.name} Sponsor</h3>
                  <p className={styles.tierPrice}>{tier.price}</p>
                  <ul className={styles.benefits}>
                    {tier.benefits.map((benefit) => (
                      <li key={benefit}><Check size={16} aria-hidden="true" />{benefit}</li>
                    ))}
                  </ul>
                  <Link href={`/sponsors/payment/${tier.id}`} className={styles.tierButton}>
                    Select {tier.name} <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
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

      <section className={`${styles.section} ${styles.events}`} id="event-sponsorship" aria-labelledby="event-sponsors-title">
        <div className={styles.shell}>
          <header className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}><span /> Event sponsorship</p>
              <h2 id="event-sponsors-title">Find the right event for your brand</h2>
            </div>
            <p>Explore the main events, from the runway to the live stage, and find an audience that shares your interests.</p>
          </header>
          <SponsorEventCarousel />

          <div className={styles.sideEvents}>
            <h3 className={styles.eyebrow}>Side events</h3>
            <ul className={styles.eventList}>
              {SIDE_SPONSOR_EVENTS.map((event) => {
                const Icon = eventIcons[event.id];
                return (
                  <li key={event.id}>
                    <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                    <div><h4>{event.name}</h4><p>{event.type}</p></div>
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
