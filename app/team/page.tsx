import type { Metadata } from "next";
import { TeamGrid } from "@/components/team/TeamGrid";

export const metadata: Metadata = {
  title: "Team",
  description: "Faculty coordinators, the core committee, department heads, and the people who build the festival.",
};

export default function TeamPage() {
  return <TeamGrid />;
}
