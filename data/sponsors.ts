const sharedBenefits = [
  "Logo on stage backdrop, posters and banners",
  "LED screen display",
  "Complimentary stall",
  "Anchor announcements",
  "Seminar publicity",
] as const;

export const SPONSOR_TIERS = [
  {
    id: "platinum",
    name: "Platinum",
    price: "₹50,000–₹65,000",
    benefits: ["Logo on the right T-shirt sleeve", ...sharedBenefits],
  },
  {
    id: "gold",
    name: "Gold",
    price: "₹35,000–₹45,000",
    benefits: ["Logo on the left T-shirt sleeve", ...sharedBenefits],
  },
  {
    id: "silver",
    name: "Silver",
    price: "₹25,000–₹30,000",
    benefits: ["Logo displayed on electronic screens", "Anchor announcement"],
  },
] as const;

export const MAIN_SPONSOR_EVENTS = [
  {
    id: "fashion",
    name: "L’ALLURE",
    type: "Fashion show",
    image: "/images/art/fashion-vastra.jpg",
    description: "A natural fit for jewellery and clothing brands looking to connect with an audience drawn to fashion and design.",
  },
  {
    id: "flight",
    name: "FLIGHT OF FEET",
    type: "Dance competition",
    image: "/images/art/dance-nritya.jpg",
    description: "Back student dancers as they share the choreography and movement they’ve made their own.",
  },
  {
    id: "octet",
    name: "OCTET",
    type: "Singing competition",
    image: "/images/art/baithak-dusk.jpg",
    description: "Support student vocalists as they bring their own interpretations to the stage.",
  },
  {
    id: "band",
    name: "BAND PERFORMANCE",
    type: "Live music",
    image: "/images/art/music-alaap.jpg",
    description: "Bring your brand to a live set that gives festivalgoers a reason to gather around the stage.",
  },
] as const;

export const SIDE_SPONSOR_EVENTS = [
  { id: "raw-and-relish", name: "Raw and Relish", type: "Non-fire cooking" },
  { id: "fandom-forge", name: "Fandom Forge", type: "Cosplay" },
  { id: "scrap-culture", name: "Scrap Culture", type: "Art from waste" },
] as const;

export const SPONSOR_STATS = [
  { id: "footfall", value: 3000, suffix: "+", label: "Festival footfall", detail: "Across UTOPIA 2027" },
  { id: "colleges", value: 40, suffix: "+", label: "Visiting colleges", detail: "An intercollege audience" },
  {
    id: "events",
    value: MAIN_SPONSOR_EVENTS.length + SIDE_SPONSOR_EVENTS.length,
    suffix: "",
    label: "Total events",
    detail: "Main and side events",
  },
] as const;

export const SPONSOR_SUBMISSION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdE7wkvlkS7R-B-pNTvhk5Dp-1tI93pCIxUNC0RbC3za3Fe5A/viewform";
