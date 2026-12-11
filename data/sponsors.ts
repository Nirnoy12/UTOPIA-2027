// FAKE DATA — Replace all sponsor pricing, benefits, partner placeholders, and FAQs before launch.

export interface WhySponsorPoint {
  id: string;
  metric: string;
  title: string;
  description: string;
}

export interface SponsorTier {
  id: "title" | "platinum" | "gold" | "silver" | "associate";
  name: string;
  priceLabel: string;
  slotsLabel: string;
  tagline: string;
  featured?: boolean;
  highlights: string[];
}

export interface ComparisonRow {
  feature: string;
  title: string | boolean;
  platinum: string | boolean;
  gold: string | boolean;
  silver: string | boolean;
  associate: string | boolean;
}

export interface SponsorLogoItem {
  id: string;
  name: string;
  category: string;
  tierLabel: string;
  logoSrc: string;
}

export interface SponsorFAQItem {
  id: string;
  question: string;
  answer: string;
}

export const WHY_SPONSOR_POINTS: WhySponsorPoint[] = [
  {
    id: "reach",
    metric: "29–30 Jan 2027",
    title: "Campus & Inter-College Reach",
    description:
      "Meet engineering, management, arts, and design students face-to-face across two full festival days of stage shows and daytime footfall at MCKVIE Liluah.",
  },
  {
    id: "visibility",
    metric: "2 Headline Nights",
    title: "Center-Stage & Campus Presence",
    description:
      "From wide amphitheatre backdrops and courtyard arches to printed passes, event banners, and festival digital reels.",
  },
  {
    id: "activation",
    metric: "Direct Sampling",
    title: "Experiential Booths & Product Trials",
    description:
      "Dedicated high-footfall pavilions, live host mentions between sets, and youth sampling zones tailored around your goals.",
  },
];

export const SPONSOR_TIERS: SponsorTier[] = [
  {
    id: "title",
    name: "Title Partner",
    priceLabel: "₹3,50,000",
    slotsLabel: "1 Exclusive Slot",
    tagline: "Festival named 'Your Brand presents UTOPIA 2027' across every touchpoint.",
    featured: true,
    highlights: [
      "Naming rights on main stage, passes, and press releases",
      "60-second brand film between headliner sets",
      "Prime 20×15 ft flagship activation pavilion",
      "12 VIP hospitality & backstage passes",
    ],
  },
  {
    id: "platinum",
    name: "Platinum Partner",
    priceLabel: "₹2,00,000",
    slotsLabel: "2 Slots",
    tagline: "Co-powered-by positioning with flagship event naming and heavy stage airtime.",
    highlights: [
      "Co-powered-by lockup on stage backdrop & digital creatives",
      "Exclusive naming rights to 1 flagship event (Dance or Band)",
      "15×12 ft high-footfall campus stall",
      "8 VIP hospitality passes",
    ],
  },
  {
    id: "gold",
    name: "Gold Partner",
    priceLabel: "₹1,10,000",
    slotsLabel: "4 Slots",
    tagline: "High-visibility stage branding, stall presence, and digital campaign integration.",
    highlights: [
      "Prominent logo placement on stage wings & website",
      "10×10 ft brand activation booth",
      "2 dedicated social reel shoutouts",
      "5 VIP passes",
    ],
  },
  {
    id: "silver",
    name: "Silver Partner",
    priceLabel: "₹60,000",
    slotsLabel: "6 Slots",
    tagline: "Strong campus booth visibility paired with event-specific sponsorship.",
    highlights: [
      "Sponsor credit for 1 category event",
      "8×8 ft campus engagement stall",
      "Logo on official website & schedule",
      "3 VIP passes",
    ],
  },
  {
    id: "associate",
    name: "Associate / Kind Partner",
    priceLabel: "₹25,000+",
    slotsLabel: "Flexible Slots",
    tagline: "Ideal for food, beverage, gifting, or media partners supporting festival operations.",
    highlights: [
      "Product sampling & voucher distribution in welcome kits",
      "Logo placement in sponsor strip & footer credits",
      "On-ground standee & MC mentions",
      "2 VIP passes",
    ],
  },
];

export const SPONSOR_COMPARISON: ComparisonRow[] = [
  {
    feature: "Festival Naming / Powered-By Rights",
    title: "Presents",
    platinum: "Powered By",
    gold: false,
    silver: false,
    associate: false,
  },
  {
    feature: "Main Stage LED & Backdrop Presence",
    title: "Hero Lockup",
    platinum: "Primary",
    gold: "Secondary",
    silver: "Footer Strip",
    associate: "Shared Loop",
  },
  {
    feature: "On-Campus Brand Stall / Pavilion",
    title: "20×15 ft",
    platinum: "15×12 ft",
    gold: "10×10 ft",
    silver: "8×8 ft",
    associate: "Kiosk",
  },
  {
    feature: "Flagship Event Naming Rights",
    title: "2 Events",
    platinum: "1 Event",
    gold: "Category",
    silver: false,
    associate: false,
  },
  {
    feature: "Stage Video Spot During Pro-Show",
    title: "60 sec",
    platinum: "30 sec",
    gold: "15 sec",
    silver: false,
    associate: false,
  },
  {
    feature: "Official Website & Social Campaign Reels",
    title: "4 Reels",
    platinum: "3 Reels",
    gold: "2 Reels",
    silver: "1 Story/Post",
    associate: "Logo Credit",
  },
  {
    feature: "VIP & Backstage Hospitality Passes",
    title: "12 Passes",
    platinum: "8 Passes",
    gold: "5 Passes",
    silver: "3 Passes",
    associate: "2 Passes",
  },
];

export const PAST_SPONSORS: SponsorLogoItem[] = [
  {
    id: "sp-1",
    name: "Apex Audio Labs",
    category: "Audio & Electronics",
    tierLabel: "Past Title",
    logoSrc: "/images/sponsors/sponsor-1.svg",
  },
  {
    id: "sp-2",
    name: "Nova FinTech",
    category: "Youth Banking",
    tierLabel: "Past Platinum",
    logoSrc: "/images/sponsors/sponsor-2.svg",
  },
  {
    id: "sp-3",
    name: "Volt Energy Co.",
    category: "Beverages",
    tierLabel: "Beverage Partner",
    logoSrc: "/images/sponsors/sponsor-3.svg",
  },
  {
    id: "sp-4",
    name: "Kinetix Streetwear",
    category: "Apparel",
    tierLabel: "Merch Partner",
    logoSrc: "/images/sponsors/sponsor-4.svg",
  },
  {
    id: "sp-5",
    name: "Metro Mobility",
    category: "Commute",
    tierLabel: "Travel Partner",
    logoSrc: "/images/sponsors/sponsor-5.svg",
  },
  {
    id: "sp-6",
    name: "Pulse FM Digital",
    category: "Media",
    tierLabel: "Media Partner",
    logoSrc: "/images/sponsors/sponsor-6.svg",
  },
];

export const SPONSOR_FAQS: SponsorFAQItem[] = [
  {
    id: "faq-1",
    question: "Can sponsorship deliverables be customized for product sampling or hiring?",
    answer:
      "Yes. Beyond standard Title through Associate tiers, we tailor campus hackathons, product demo booths, QR lead-gen challenges, and internship outreach desks around your exact KPIs.",
  },
  {
    id: "faq-2",
    question: "How are Title and Platinum partners integrated into the two celebrity pro-show nights?",
    answer:
      "Title and Platinum partners receive co-presenting billing across both 29 and 30 January main-stage concerts, LED backdrop reels before each headline artist set, and VIP stage hospitality.",
  },
  {
    id: "faq-3",
    question: "Do you provide post-event reach reports and invoicing?",
    answer:
      "Yes. Partners receive official institutional acknowledgment, GST-compliant invoicing documentation where applicable, and a post-fest recap with crowd photography and social reach metrics.",
  },
  {
    id: "faq-4",
    question: "How early should brands confirm Title or Platinum exclusivity?",
    answer:
      "Category exclusivity (e.g., sole Beverage, Banking, or Tech partner) is allocated strictly on a first-confirmed basis via the Sponsor Inquiry Form.",
  },
];
