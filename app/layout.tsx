import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Figtree, Fraunces } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Preloader } from "@/components/motion/Preloader";
import { ThemeRuntime } from "@/components/motion/ThemeRuntime";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";
import "./globals.css";

// Max 2 font families, <= 3 weights each: Fraunces (cultural woodblock display) + Figtree (UI/body)
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F6EFE2",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(ENV.siteUrl),
  title: {
    default: `${SITE_CONFIG.name} — College Cultural, Music & Dance Festival`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: ENV.siteUrl,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Festival",
    name: SITE_CONFIG.name,
    url: ENV.siteUrl,
    description: SITE_CONFIG.description,
    startDate: SITE_CONFIG.tentativeDateISO,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: SITE_CONFIG.venue,
    },
    organizer: {
      "@type": "Organization",
      name: SITE_CONFIG.hostInstitute,
      email: SITE_CONFIG.contactEmail,
    },
  };

  return (
    <html
      lang="en"
      data-theme={ENV.themePreset}
      className={`${fraunces.variable} ${figtree.variable}`}
    >
      <body className="relative min-h-screen bg-bg text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
        />

        {/* Subtle cotton-paper risograph texture across viewport */}
        <div
          aria-hidden="true"
          className="paper-grain-overlay pointer-events-none fixed inset-0 z-[95] opacity-[0.045] mix-blend-multiply"
        />

        <MotionProvider>
          <Suspense fallback={null}>
            <ThemeRuntime />
          </Suspense>
          <Preloader />
          <CustomCursor />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-pill focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-accent-ink"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="min-h-[calc(100vh-var(--nav-height))]">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
