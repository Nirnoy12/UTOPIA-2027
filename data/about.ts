export interface AboutFaq {
  id: string;
  q: string;
  a: string;
}

export const ABOUT_FAQS = [
  {
    id: "when-where",
    q: "When and where is UTOPIA 2K27 hosted?",
    a: "Scheduled for 29–30 January 2027 at the MCKV Institute of Engineering campus in Liluah, Howrah, West Bengal.",
  },
  {
    id: "registration",
    q: "How do students register for competitions?",
    a: "Visit the Events page to check audition schedules, eligibility, and official registration links. Octet (singing), Flight of Feet (solo, duo and group dance), L'Allure (fashion show) and Band Performance registration details are currently live on the Events page.",
  },
  {
    id: "sponsorship",
    q: "How can brands partner or sponsor UTOPIA 2K27?",
    a: "Explore partnership tiers on the Sponsors page and submit the Become a Sponsor form, or contact our student desk directly through the Contact page.",
  },
  {
    id: "schedule-lineup",
    q: "When will the day-wise schedule and guest lineup be announced?",
    a: "Final day-wise timings and performing guest artists will be unveiled progressively on the Schedule and Home pages ahead of the festival.",
  },
] as const satisfies readonly AboutFaq[];
