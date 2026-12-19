import type { Metadata } from "next";
import { AboutExperience } from "./AboutExperience";
import { ABOUT_FAQS } from "@/data/about";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/utils";

const ABOUT_DESCRIPTION =
  "Explore UTOPIA 2K27 — Echoes of Euphoria. The annual cultural program of MCKV Institute of Engineering returns on 29 & 30 January 2027 in Liluah, Howrah.";

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: ABOUT_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: ENV.siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "About",
          item: `${ENV.siteUrl}/about`,
        },
      ],
    },
  ],
};

export const metadata: Metadata = {
  title: "About — Echoes of Euphoria",
  description: ABOUT_DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    title: `About — Echoes of Euphoria | ${SITE_CONFIG.name}`,
    description: ABOUT_DESCRIPTION,
    url: `${ENV.siteUrl}/about`,
    siteName: SITE_CONFIG.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `About — Echoes of Euphoria | ${SITE_CONFIG.name}`,
    description: ABOUT_DESCRIPTION,
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <AboutExperience />
    </>
  );
}
