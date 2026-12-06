// FAKE DATA — Replace placeholder team members, roles, and social profiles before launch.
// Note: Never expose personal phone numbers or private emails unredacted without consent.

export type TeamGroup =
  | "Faculty Coordinators"
  | "Core Committee"
  | "Department Heads"
  | "Developers & Design";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  group: TeamGroup;
  department?: string;
  image: string;
  linkedin?: string;
  instagram?: string;
}

export const TEAM_GROUPS: TeamGroup[] = [
  "Faculty Coordinators",
  "Core Committee",
  "Department Heads",
  "Developers & Design",
];

export const TEAM_DATA: TeamMember[] = [
  {
    id: "tm-1",
    name: "Dr. Anirban Sen",
    role: "Faculty Convener",
    group: "Faculty Coordinators",
    department: "Cultural Affairs",
    image: "/images/team/member-1.svg",
    linkedin: "https://linkedin.com",
  },
  {
    id: "tm-2",
    name: "Prof. Meenakshi Roy",
    role: "Faculty Co-Convener & Finance",
    group: "Faculty Coordinators",
    department: "Student Welfare",
    image: "/images/team/member-2.svg",
    linkedin: "https://linkedin.com",
  },
  {
    id: "tm-3",
    name: "Rohan Chatterjee",
    role: "Festival Lead & General Secretary",
    group: "Core Committee",
    department: "Operations",
    image: "/images/team/member-3.svg",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
  },
  {
    id: "tm-4",
    name: "Ishita Mukherjee",
    role: "Head of Sponsorships & Brand Relations",
    group: "Core Committee",
    department: "Partnerships",
    image: "/images/team/member-4.svg",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
  },
  {
    id: "tm-5",
    name: "Siddharth Verma",
    role: "Cultural & Artist Programming Lead",
    group: "Core Committee",
    department: "Lineup & Stage",
    image: "/images/team/member-5.svg",
    instagram: "https://instagram.com",
  },
  {
    id: "tm-6",
    name: "Tanya Dasgupta",
    role: "Sponsorship & PR Head",
    group: "Department Heads",
    department: "Corporate Outreach",
    image: "/images/team/member-6.svg",
    linkedin: "https://linkedin.com",
  },
  {
    id: "tm-7",
    name: "Arjun Kulkarni",
    role: "Stage & Technical Production Head",
    group: "Department Heads",
    department: "Sound & Lighting",
    image: "/images/team/member-7.svg",
    instagram: "https://instagram.com",
  },
  {
    id: "tm-8",
    name: "Niharika Ghosh",
    role: "Hospitality & Contingent Head",
    group: "Department Heads",
    department: "Guest Relations",
    image: "/images/team/member-8.svg",
    linkedin: "https://linkedin.com",
  },
  {
    id: "tm-9",
    name: "Nirnoy Dey",
    role: "Lead Experience Engineer & Architect",
    group: "Developers & Design",
    department: "Web & Motion",
    image: "/images/team/member-9.svg",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
  },
  {
    id: "tm-10",
    name: "Aarav Bose",
    role: "Visual Identity & Motion Designer",
    group: "Developers & Design",
    department: "Brand Systems",
    image: "/images/team/member-10.svg",
    linkedin: "https://linkedin.com",
  },
];
