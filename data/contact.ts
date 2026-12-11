// FAKE DATA — Replace coordinator contact channels and campus coordinates before launch.

export interface CoordinatorContact {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  focus: string;
}

export const COORDINATOR_CONTACTS: CoordinatorContact[] = [
  {
    id: "cc-1",
    name: "Ishita Mukherjee",
    role: "Head of Sponsorships & Brand Relations",
    email: "sponsors@utopiafest.edu.example",
    phone: "+91 90000 11101",
    focus: "Title, Platinum, Gold tiers, brand stalls & MoUs",
  },
  {
    id: "cc-2",
    name: "Rohan Chatterjee",
    role: "Festival Lead",
    email: "lead@utopiafest.edu.example",
    phone: "+91 90000 11102",
    focus: "Contingent queries, pro-show & campus permissions",
  },
];

export const INQUIRY_TOPICS = [
  "Brand Sponsorship / Partnership",
  "Stall / Food Vendor Inquiry",
  "Inter-College Participation",
  "Media / Press Pass",
  "General Question",
] as const;

export const CONTACT_META = {
  responseTime: "Under 24 hours on business days",
  officeHours: "Mon – Sat, 10:00 AM – 6:30 PM IST",
  campusLabel: "MCKV Institute of Engineering",
  campusAddress: "243, G. T. Road (North), Liluah, Howrah, West Bengal – 711204",
  mapsUrl:
    "https://www.google.com/maps/place/MCKV+Institute+of+Engineering/@22.619495,88.3456607,17z/data=!4m14!1m7!3m6!1s0x39f89d65da7b3775:0x30915f7e98f1b0d5!2sMCKV+Institute+of+Engineering!8m2!3d22.619495!4d88.3482356!16s%2Fm%2F03y9bjs!3m5!1s0x39f89d65da7b3775:0x30915f7e98f1b0d5!8m2!3d22.619495!4d88.3482356!16s%2Fm%2F03y9bjs?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D",
};
