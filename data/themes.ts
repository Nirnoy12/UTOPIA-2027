// FAKE DATA — Theme shortlist is provisional until the 2027 theme is announced.

export interface ThemeCandidate {
  id: string;
  name: string;
  line: string;
  keywords: string[];
}

export const THEME_STATUS = "Shortlist — final 2027 theme announced soon";

export const THEME_CANDIDATES: ThemeCandidate[] = [
  {
    id: "tradition-meets-tomorrow",
    name: "Tradition Meets Tomorrow",
    line: "Old courtyards, new circuitry. Handloom and beats wired into one stage.",
    keywords: ["Heritage", "Circuitry", "Craft"],
  },
  {
    id: "beyond-the-ordinary",
    name: "Beyond The Ordinary",
    line: "Everything familiar, pushed one step past its edge.",
    keywords: ["Bold", "Unexpected", "Limitless"],
  },
  {
    id: "echoes-of-euphoria",
    name: "Echoes of Euphoria",
    line: "A night that keeps ringing long after the last drum.",
    keywords: ["Afterglow", "Rhythm", "Memory"],
  },
  {
    id: "retro-reimagined",
    name: "Retro Reimagined",
    line: "Analog warmth rebuilt with a modern pulse.",
    keywords: ["Film grain", "Vinyl", "Neon"],
  },
  {
    id: "a-symphony-of-dreams",
    name: "A Symphony of Dreams",
    line: "Every college a voice, every voice in harmony.",
    keywords: ["Harmony", "Imagination", "Orchestra"],
  },
];
