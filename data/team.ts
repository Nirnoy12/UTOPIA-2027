// FAKE DATA — Replace placeholder team members, roles, and social profiles before launch.
// Photos are intentionally left empty ("") so real portraits can be fitted cleanly once photographed.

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
  /** Empty string until real member portraits are dropped into /public/images/team/ */
  image: string;
  linkedin?: string;
  github?: string;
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
    image: "",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  {
    id: "tm-2",
    name: "Prof. Meenakshi Roy",
    role: "Faculty Co-Convener & Finance",
    group: "Faculty Coordinators",
    department: "Student Welfare",
    image: "",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  {
    id: "tm-3",
    name: "Rohan Chatterjee",
    role: "Festival Lead & General Secretary",
    group: "Core Committee",
    department: "Operations",
    image: "",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  {
    id: "tm-4",
    name: "Ishita Mukherjee",
    role: "Head of Sponsorships & Brand Relations",
    group: "Core Committee",
    department: "Partnerships",
    image: "",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  {
    id: "tm-5",
    name: "Siddharth Verma",
    role: "Cultural & Artist Programming Lead",
    group: "Core Committee",
    department: "Lineup & Stage",
    image: "",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  {
    id: "tm-6",
    name: "Ananya Bhattacharya",
    role: "Creative Direction & Curatorial Lead",
    group: "Core Committee",
    department: "Stage Aesthetics",
    image: "",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  {
    id: "tm-7",
    name: "Tanya Dasgupta",
    role: "Sponsorship & PR Head",
    group: "Department Heads",
    department: "Corporate Outreach",
    image: "",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  {
    id: "tm-8",
    name: "Arjun Kulkarni",
    role: "Stage & Technical Production Head",
    group: "Department Heads",
    department: "Sound & Lighting",
    image: "",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  {
    id: "tm-9",
    name: "Niharika Ghosh",
    role: "Hospitality & Contingent Head",
    group: "Department Heads",
    department: "Guest Relations",
    image: "",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  {
    id: "tm-10",
    name: "Devjyoti Sinha",
    role: "Dance & Choreography Wing Head",
    group: "Department Heads",
    department: "Performing Arts",
    image: "",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  {
    id: "tm-11",
    name: "Kavya Subramanian",
    role: "Fashion & Crafts Pavilion Head",
    group: "Department Heads",
    department: "Atelier & Couture",
    image: "",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  {
    id: "tm-12",
    name: "Nirnoy Dey",
    role: "Lead Experience Engineer & Architect",
    group: "Developers & Design",
    department: "Web & Motion",
    image: "",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  {
    id: "tm-13",
    name: "Debayan Ghosh",
    role: "Frontend Motion & UI Engineer",
    group: "Developers & Design",
    department: "Web & Interactive",
    image: "",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  {
    id: "tm-14",
    name: "Aarav Bose",
    role: "Visual Identity & Print Designer",
    group: "Developers & Design",
    department: "Brand Systems",
    image: "",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  {
    id: "tm-15",
    name: "Sohini Sarkar",
    role: "Interactive Graphics & Stage Media",
    group: "Developers & Design",
    department: "Visual Direction",
    image: "",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
  {
    id: "tm-16",
    name: "Pratik Nandi",
    role: "Creative Systems & Tooling Lead",
    group: "Developers & Design",
    department: "Engineering",
    image: "",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  },
];
