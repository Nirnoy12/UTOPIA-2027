import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SponsorPackageArtwork } from "@/app/sponsors/SponsorPackageArtwork";
import { SPONSOR_SUBMISSION_URL, SPONSOR_TIERS } from "@/data/site";
import styles from "@/app/sponsors/SponsorsExperience.module.css";

export const metadata: Metadata = {
  title: "Sponsorship next steps",
  robots: { index: false, follow: false },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return SPONSOR_TIERS.map(({ id }) => ({ tier: id }));
}

export default async function SponsorPackagePage({ params }: { params: Promise<{ tier: string }> }) {
  const { tier } = await params;
  const selection = SPONSOR_TIERS.find(({ id }) => id === tier);
  if (!selection) notFound();
  const tierSelectionHref = `/sponsors#${selection.group}-tiers`;

  return (
    <div className={styles.page}>
      <header className={styles.paymentHero}>
        <div className={`${styles.shell} ${styles.packageHeroLayout}`}>
          <div>
            <Link href={tierSelectionHref} className={styles.backLink}>
              <ArrowLeft size={16} aria-hidden="true" /> Change sponsorship tier
            </Link>
            <p className={styles.eyebrow}><span /> UTOPIA 2027 · Sponsorship next steps</p>
            <h1>{selection.title}</h1>
          </div>
          <SponsorPackageArtwork className={styles.packageArtwork} />
        </div>
      </header>

      <div className={`${styles.shell} ${styles.paymentSection}`}>
        <ol className={styles.paymentSteps} aria-label="Sponsorship steps">
          <li className={styles.stepLinkItem}>
            <Link href={tierSelectionHref} className={styles.stepLink}>
              <strong>01</strong> Select a tier <ArrowLeft size={16} aria-hidden="true" />
            </Link>
          </li>
          <li aria-current="step"><strong>02</strong> Contact the team</li>
          <li><strong>03</strong> Submit your details</li>
        </ol>

        <div className={styles.paymentGrid}>
          <section className={styles.formPanel} aria-labelledby="confirm-package">
            <p className={styles.eyebrow}><span /> Confirm your package</p>
            <h2 id="confirm-package">Talk to the sponsorship team</h2>
            <p>Get in touch to discuss the {selection.name} package and confirm the details.</p>
            <Link href="/contact" className={styles.tierButton}>
              Contact the team <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </section>

          <section className={styles.formPanel} aria-labelledby="submit-details">
            <p className={styles.eyebrow}><span /> After confirmation</p>
            <h2 id="submit-details">Submit your sponsorship details</h2>
            <p>Once the team confirms your package, use the Google Form to send your sponsorship details.</p>
            <a href={SPONSOR_SUBMISSION_URL} className={styles.goldButton} target="_blank" rel="noreferrer">
              Open submission form <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </section>
        </div>
      </div>
    </div>
  );
}
