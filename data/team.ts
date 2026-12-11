// FAKE DATA — Replace placeholder team members, roles, and social profiles before launch.
// Photos are intentionally left empty ("") so real portraits can be fitted cleanly later.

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

const CORE_MEMBERS: TeamMember[] = [
  { id: "tm-1", name: "Dr. Anirban Sen", role: "Faculty Convener", group: "Faculty Coordinators", department: "Cultural Affairs", image: "", linkedin: "https://linkedin.com", github: "https://github.com" },
  { id: "tm-2", name: "Prof. Meenakshi Roy", role: "Faculty Co-Convener & Finance", group: "Faculty Coordinators", department: "Student Welfare", image: "", linkedin: "https://linkedin.com", github: "https://github.com" },
  { id: "tm-3", name: "Rohan Chatterjee", role: "Festival Lead & General Secretary", group: "Core Committee", department: "Operations", image: "", linkedin: "https://linkedin.com", github: "https://github.com" },
  { id: "tm-4", name: "Ishita Mukherjee", role: "Head of Sponsorships & Brand Relations", group: "Core Committee", department: "Partnerships", image: "", linkedin: "https://linkedin.com", github: "https://github.com" },
  { id: "tm-5", name: "Siddharth Verma", role: "Cultural & Artist Programming Lead", group: "Core Committee", department: "Lineup & Stage", image: "", linkedin: "https://linkedin.com", github: "https://github.com" },
  { id: "tm-6", name: "Ananya Bhattacharya", role: "Creative Direction & Curatorial Lead", group: "Core Committee", department: "Stage Aesthetics", image: "", linkedin: "https://linkedin.com", github: "https://github.com" },
  { id: "tm-7", name: "Tanya Dasgupta", role: "Sponsorship & PR Head", group: "Department Heads", department: "Corporate Outreach", image: "", linkedin: "https://linkedin.com", github: "https://github.com" },
  { id: "tm-8", name: "Arjun Kulkarni", role: "Stage & Technical Production Head", group: "Department Heads", department: "Sound & Lighting", image: "", linkedin: "https://linkedin.com", github: "https://github.com" },
  { id: "tm-9", name: "Niharika Ghosh", role: "Hospitality & Contingent Head", group: "Department Heads", department: "Guest Relations", image: "", linkedin: "https://linkedin.com", github: "https://github.com" },
  { id: "tm-10", name: "Devjyoti Sinha", role: "Dance & Choreography Wing Head", group: "Department Heads", department: "Performing Arts", image: "", linkedin: "https://linkedin.com", github: "https://github.com" },
  { id: "tm-11", name: "Kavya Subramanian", role: "Fashion & Crafts Pavilion Head", group: "Department Heads", department: "Atelier & Couture", image: "", linkedin: "https://linkedin.com", github: "https://github.com" },
  { id: "tm-12", name: "Nirnoy Dey", role: "Lead Experience Engineer & Architect", group: "Developers & Design", department: "Web & Motion", image: "", linkedin: "https://linkedin.com", github: "https://github.com" },
  { id: "tm-13", name: "Debayan Ghosh", role: "Frontend Motion & UI Engineer", group: "Developers & Design", department: "Web & Interactive", image: "", linkedin: "https://linkedin.com", github: "https://github.com" },
  { id: "tm-14", name: "Aarav Bose", role: "Visual Identity & Print Designer", group: "Developers & Design", department: "Brand Systems", image: "", linkedin: "https://linkedin.com", github: "https://github.com" },
  { id: "tm-15", name: "Sohini Sarkar", role: "Interactive Graphics & Stage Media", group: "Developers & Design", department: "Visual Direction", image: "", linkedin: "https://linkedin.com", github: "https://github.com" },
  { id: "tm-16", name: "Pratik Nandi", role: "Creative Systems & Tooling Lead", group: "Developers & Design", department: "Engineering", image: "", linkedin: "https://linkedin.com", github: "https://github.com" },
];

const EXTRA_ROSTER: Array<[string, string, TeamGroup, string]> = [
  ["Ritwik Sen", "Logistics & Security Lead", "Core Committee", "Operations"],
  ["Meghna Banerjee", "Campus Ambassador Lead", "Department Heads", "Outreach"],
  ["Saurav Ganguly", "Audio Engineering Lead", "Department Heads", "Sound Rig"],
  ["Diya Kapoor", "Music Showcase Coordinator", "Department Heads", "Music Wing"],
  ["Arko Basu", "Photography & Film Director", "Developers & Design", "Media Reel"],
  ["Nandini Saha", "Singing Event Coordinator", "Department Heads", "Octet"],
  ["Karan Malhotra", "Off-Stage Events Coordinator", "Department Heads", "Off-Stage"],
  ["Shreya Chakraborty", "Partner Hospitality Lead", "Core Committee", "Sponsor Ops"],
  ["Rishabh Tiwari", "3D Stage Visuals & Shaders", "Developers & Design", "Visuals"],
  ["Aditi Nair", "Choreography Liaison", "Department Heads", "Dance Wing"],
  ["Subham Dutta", "Vendor & Food Court Lead", "Core Committee", "Grounds"],
  ["Poulomi Gupta", "Typography & Poster Artist", "Developers & Design", "Print Atelier"],
  ["Tanmay Joshi", "Lighting & DMX Technician", "Department Heads", "Production"],
  ["Anwesha Pal", "Backstage Check-In Lead", "Department Heads", "Artist Care"],
  ["Vikramaditya Rao", "Finance & Compliance", "Core Committee", "Treasury"],
  ["Sayantani Mitra", "Social Campaigns & Reels", "Developers & Design", "Editorial"],
  ["Harshvardhan Shah", "Main Gate Security Coordinator", "Core Committee", "Campus Ops"],
  ["Sreoshi Sengupta", "Live Band Stage Producer", "Department Heads", "Band Wing"],
  ["Soumya Bhattacharya", "Frontend Systems Engineer", "Developers & Design", "Web Team"],
  ["Zoya Khan", "Fashion Show Coordinator", "Department Heads", "L'Allure Wing"],
  ["Abhijit Mondal", "Power & Stage Carpentry", "Department Heads", "Infrastructure"],
  ["Tamanna Bose", "Press & Media Desk Lead", "Department Heads", "PR & Press"],
  ["Neeladri Das", "Soundcheck & Backline Tech", "Department Heads", "Sound Rig"],
  ["Priyanka Iyer", "Visiting Contingent Care", "Department Heads", "Hospitality"],
  ["Sayan Haldar", "Motion Choreography Dev", "Developers & Design", "Web & Motion"],
  ["Madhurima Roy", "Craft Workshop Lead", "Department Heads", "Fine Arts"],
  ["Ayushman Chatterjee", "Sponsor Pavilion Lead", "Core Committee", "Partnerships"],
  ["Rupsha Bhowmik", "Motion Posters & Loops", "Developers & Design", "Media Reel"],
  ["Chirag Agarwal", "Ticketing & Entry Desk", "Core Committee", "Operations"],
  ["Oindrila Das", "Cosplay & Creative Coordinator", "Department Heads", "Off-Stage"],
  ["Kaushik Pramanik", "LED Wall Visual Jockey", "Developers & Design", "Stage Media"],
  ["Neha Kulkarni", "Sponsor MoU Desk", "Core Committee", "Partnerships"],
  ["Debottam Paul", "Infrastructure & Seating", "Department Heads", "Grounds"],
  ["Sanchita Chowdhury", "Greenroom Hospitality", "Department Heads", "Artist Care"],
  ["Gaurav Choudhary", "Volunteer Marshal Lead", "Core Committee", "Operations"],
  ["Ahana Sengupta", "Illustration & Motifs", "Developers & Design", "Brand Systems"],
  ["Tushar Karmakar", "Stage Security Lead", "Department Heads", "Operations"],
  ["Eshita Mukherjee", "Brand Booth Operations", "Department Heads", "Sponsor Ops"],
  ["Rajarshi Banerjee", "Streaming & Capture Crew", "Developers & Design", "Media Reel"],
  ["Supriti Maity", "Registration & Kits Lead", "Department Heads", "Guest Relations"],
  ["Ayanangshu Jana", "Backend & Registration QA", "Developers & Design", "Engineering"],
  ["Ipsita Barik", "Judge Liaison Coordinator", "Core Committee", "Cultural Wing"],
  ["Sagnik Majumdar", "Drone & Aftermovie Lead", "Developers & Design", "Media Reel"],
  ["Anindita Basu", "Closing Pro-Show Steward", "Core Committee", "Main Stage"],
];

export const TEAM_DATA: TeamMember[] = [
  ...CORE_MEMBERS,
  ...EXTRA_ROSTER.map(([name, role, group, department], i) => ({
    id: `tm-${CORE_MEMBERS.length + i + 1}`,
    name,
    role,
    group,
    department,
    image: "",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
  })),
];
