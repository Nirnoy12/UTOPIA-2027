import type { Metadata } from "next";
import { ContactExperience } from "@/components/sections/ContactExperience";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the UTOPIA 2027 sponsorship, operations, and contingent coordination team.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${SITE_CONFIG.name}`,
    description: "Get in touch with UTOPIA 2027 organizers and sponsorship leads.",
    url: `${ENV.siteUrl}/contact`,
  },
};

export default function ContactPage() {
  return <ContactExperience />;
}
