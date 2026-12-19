const rawSponsorUrl = process.env.NEXT_PUBLIC_SPONSOR_FORM_URL?.trim();
const resolvedSponsorUrl =
  rawSponsorUrl && !rawSponsorUrl.includes("REPLACE_") ? rawSponsorUrl : "/revealing-soon";

export const ENV = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://www.utopiamckvie.site",
  sponsorFormUrl: resolvedSponsorUrl,
  enableAnalytics: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true",
} as const;

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function isExternalHref(href?: string): boolean {
  if (!href) return false;
  return (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  );
}

export const EXTERNAL_LINK_PROPS = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

export function getExternalLinkProps(href?: string) {
  return isExternalHref(href) ? EXTERNAL_LINK_PROPS : {};
}
