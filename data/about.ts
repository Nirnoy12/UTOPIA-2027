// FAKE DATA — Chapter copy is placeholder until the festival schedule locks.

export interface AboutChapter {
  id: string;
  time: string;
  title: string;
  body: string;
}

export const ABOUT_CHAPTERS: AboutChapter[] = [
  {
    id: "morning",
    time: "09:30 AM",
    title: "Morning Courtyard",
    body: "Gates open to chalk stencils, bamboo stalls, and the first dhol of the day. Visiting contingents check in while the campus wakes up in colour.",
  },
  {
    id: "golden",
    time: "05:00 PM",
    title: "Golden Stage",
    body: "Crew battles and group showcases take over the amphitheatre as the floodlights warm up and the crowd settles onto the steps.",
  },
  {
    id: "encore",
    time: "09:00 PM",
    title: "Encore Night",
    body: "Bands and the closing headliner carry the festival past midnight, with the whole courtyard singing the final chorus together.",
  },
  {
    id: "legacy",
    time: "Always",
    title: "What We Carry Home",
    body: "Every college leaves with stories, collaborations, and a stage memory. The festival is built to be remembered long after the lights go down.",
  },
];
