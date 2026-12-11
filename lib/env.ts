const rawSponsorUrl = process.env.NEXT_PUBLIC_SPONSOR_FORM_URL?.trim();
const resolvedSponsorUrl =
  rawSponsorUrl && !rawSponsorUrl.includes("REPLACE_") ? rawSponsorUrl : "/revealing-soon";

export const ENV = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://utopia-2027.vercel.app",
  sponsorFormUrl: resolvedSponsorUrl,
  enableAnalytics: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true",
} as const;
