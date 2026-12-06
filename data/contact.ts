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
  campusLabel: "Main Campus Grounds (Venue TBA)",
  campusAddress: "Liluah, Howrah — Exact stage & auditorium coordinates confirming soon.",
};
