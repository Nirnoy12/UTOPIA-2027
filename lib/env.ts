export const ENV = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://utopia-2027.vercel.app",
  sponsorFormUrl: process.env.NEXT_PUBLIC_SPONSOR_FORM_URL || "https://forms.gle/REPLACE_ME",
  enableAnalytics: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true",
} as const;
