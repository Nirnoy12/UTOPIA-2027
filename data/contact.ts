export interface CoordinatorContact {
  id: string;
  name: string;
  role: string;
  email: string;
  phone?: string;
  focus: string;
}

export const COORDINATOR_CONTACTS: CoordinatorContact[] = [
  {
    id: "cc-1",
    name: "UTOPIA 2K27 Official Desk",
    role: "Cultural Festival Committee",
    email: "utopiaculturalfestmckvie@gmail.com",
    focus: "General queries, event participation, sponsorships & campus coordination",
  },
];

export const INQUIRY_TOPICS = [
  "Event Participation",
  "Sponsorship / Partnership",
  "Media / Press Pass",
  "General Question",
] as const;

export const CONTACT_META = {
  responseTime: "Official Festival Correspondence",
  officeHours: "MCKV Institute of Engineering, Liluah, Howrah",
  campusLabel: "MCKV Institute of Engineering",
  campusAddress: "243, G. T. Road (North), Liluah, Howrah, West Bengal – 711204",
  collegeWebsiteUrl: "https://www.mckvie.edu.in/",
  mapsUrl:
    "https://www.google.com/maps/place/MCKV+Institute+of+Engineering/@22.619495,88.3456607,17z/data=!4m14!1m7!3m6!1s0x39f89d65da7b3775:0x30915f7e98f1b0d5!2sMCKV+Institute+of+Engineering!8m2!3d22.619495!4d88.3482356!16s%2Fm%2F03y9bjs!3m5!1s0x39f89d65da7b3775:0x30915f7e98f1b0d5!8m2!3d22.619495!4d88.3482356!16s%2Fm%2F03y9bjs?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D",
};
