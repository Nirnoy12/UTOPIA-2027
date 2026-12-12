// HOME PAGE SPONSOR LOGO MARQUEE REGISTRY
// To add a sponsor logo on the Home page:
// 1. Put the logo file (PNG, SVG, or WebP) inside: public/images/sponsors/
// 2. Update `name`, `tier`, `logo` (e.g. "/images/sponsors/company-logo.png"), and optional `href` below.

export interface HomeSponsorLogo {
  id: string;
  /** Company name (used for alt text and label when logo is not yet uploaded) */
  name: string;
  /** Optional sponsor tier label */
  tier?: string;
  /** Path under /public, e.g. "/images/sponsors/company.png". Leave "" until logo is ready. */
  logo: string;
  /** Optional sponsor website URL */
  href?: string;
}

export const HOME_SPONSORS: HomeSponsorLogo[] = [
  {
    id: "hs-1",
    name: "Sponsor Partner 01",
    tier: "Logo Updating Soon",
    logo: "",
  },
  {
    id: "hs-2",
    name: "Sponsor Partner 02",
    tier: "Logo Updating Soon",
    logo: "",
  },
  {
    id: "hs-3",
    name: "Sponsor Partner 03",
    tier: "Logo Updating Soon",
    logo: "",
  },
  {
    id: "hs-4",
    name: "Sponsor Partner 04",
    tier: "Logo Updating Soon",
    logo: "",
  },
  {
    id: "hs-5",
    name: "Sponsor Partner 05",
    tier: "Logo Updating Soon",
    logo: "",
  },
  {
    id: "hs-6",
    name: "Sponsor Partner 06",
    tier: "Logo Updating Soon",
    logo: "",
  },
];
