import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Unbounded } from "next/font/google";
import "./globals.css";
import { Cursor } from "@/components/site/Cursor";
import { Footer } from "@/components/site/Footer";
import { MotionProviders } from "@/components/site/MotionProviders";
import { Nav } from "@/components/site/Nav";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";

const display = Unbounded({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const THEME_STORAGE_KEY = "utopia-theme";

/* Runs before first paint so the saved or system theme applies without a flash. */
const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";}document.documentElement.dataset.theme=t;}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(ENV.siteUrl),
  title: {
    default: "UTOPIA 2027 — College Cultural, Music & Dance Festival",
    template: "%s — UTOPIA 2027",
  },
  description: SITE_CONFIG.description,
  openGraph: {
    title: "UTOPIA 2027 — College Cultural, Music & Dance Festival",
    description: SITE_CONFIG.description,
    siteName: "UTOPIA 2027",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0B0A10" },
    { media: "(prefers-color-scheme: light)", color: "#F5F0E6" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <MotionProviders>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-ember focus:px-4 focus:py-2 focus:text-on-ember"
          >
            Skip to main content
          </a>
          <SmoothScroll />
          <Cursor />
          <Nav />
          <main id="main" className="min-h-screen">
            {children}
          </main>
          <Footer />
        </MotionProviders>
      </body>
    </html>
  );
}
