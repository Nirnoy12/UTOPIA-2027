import { Suspense, type CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import {
  CanvasRuler,
  CustomCursor,
  MotionDebugHUD,
  MotionProvider,
  PageTransitionStage,
  SkinProvider,
  ThemeRuntime,
} from "@/components/MotionSystem";
import { Preloader } from "@/components/Preloader";
import { SoundController } from "@/components/SoundController";
import { FESTIVAL_COLORS, SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/utils";
import { SKIN_FONT_CLASSES } from "@/lib/fonts";
import { activeSkin } from "@/lib/theme";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: activeSkin.palette.canvas.themeColorHex,
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(ENV.siteUrl),
  icons: {
    icon: [
      { url: "/brand/favicon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: "/brand/utopia-logo.webp",
  },
  title: {
    default: `${SITE_CONFIG.name} — College Cultural, Music & Dance Festival`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "UTOPIA 2K27",
    "UTOPIA MCKVIE",
    "utopiamckvie",
    "MCKV Institute of Engineering",
    "MCKVIE annual cultural program",
    "Liluah Howrah college fest",
  ],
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
      suppressHydrationWarning
      data-theme={activeSkin.id}
      data-skin={activeSkin.id}
      className={SKIN_FONT_CLASSES}
      style={{
        "--festival-cocoa": FESTIVAL_COLORS.cocoa,
        "--festival-ember": FESTIVAL_COLORS.ember,
        "--festival-parchment": FESTIVAL_COLORS.parchment,
        "--festival-ember-ink": FESTIVAL_COLORS.emberInk,
      } as CSSProperties}
    >
      <body suppressHydrationWarning className="relative min-h-screen bg-bg text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
        />

        {/* Subtle canvas grain overlay driven by active skin opacity */}
        <div
          aria-hidden="true"
          className="paper-grain-overlay pointer-events-none fixed inset-0 z-[95] mix-blend-multiply"
          style={{ opacity: "var(--grain-opacity, 0.03)" }}
        />

        {/* Global Monet-inspired water reflection SVG displacement filter */}
        <svg aria-hidden="true" className="pointer-events-none fixed h-0 w-0 overflow-hidden">
          <defs>
            <filter id="utopia-water-ripple" x="-5%" y="-10%" width="110%" height="120%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.012 0.065"
                numOctaves="2"
                seed="4"
                result="noise"
              />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="6.5" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>

        <SkinProvider skinId={activeSkin.id}>
          <MotionProvider>
            <Suspense fallback={null}>
              <ThemeRuntime />
              <MotionDebugHUD />
            </Suspense>
            <Preloader />
            <SoundController />
            <CustomCursor />
            <CanvasRuler />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-pill focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-accent-ink"
            >
              Skip to main content
            </a>
            <Navbar />
            <PageTransitionStage>
              <main id="main-content" className="min-h-screen">
                {children}
              </main>
              <Footer />
            </PageTransitionStage>
          </MotionProvider>
        </SkinProvider>
      </body>
    </html>
  );
}
