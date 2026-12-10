import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { SplitWords } from "@/components/site/SplitWords";
import { COORDINATOR_CONTACTS, CONTACT_META } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach the UTOPIA 2027 coordinators for sponsorship, contingents, media and general questions.",
};

export default function ContactPage() {
  return (
    <section className="grid gap-20 px-6 pb-32 pt-40 md:grid-cols-[1fr_1.1fr] md:px-10">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-6">
          <p className="font-body text-xs uppercase tracking-[0.22em] text-jade">Contact</p>
          <h1 className="font-display text-[clamp(4rem,11vw,10rem)] uppercase leading-[0.85]">
            <SplitWords text="Say hello" immediate stagger={0.12} />
          </h1>
        </div>

        <ul className="flex flex-col border-t border-foreground/15">
          {COORDINATOR_CONTACTS.map((person) => (
            <li key={person.id} className="flex flex-col gap-2 border-b border-foreground/15 py-7">
              <span className="font-display text-3xl uppercase leading-none">{person.name}</span>
              <span className="text-foreground/70">{person.role}</span>
              <span className="text-sm text-foreground/50">{person.focus}</span>
              <a href={`mailto:${person.email}`} className="mt-2 w-fit text-ember transition-colors hover:text-foreground">
                {person.email}
              </a>
            </li>
          ))}
        </ul>

        <dl className="grid grid-cols-1 gap-6 font-body text-sm text-foreground/70 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-foreground/45">Response time</dt>
            <dd className="mt-2">{CONTACT_META.responseTime}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.16em] text-foreground/45">Office hours</dt>
            <dd className="mt-2">{CONTACT_META.officeHours}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs uppercase tracking-[0.16em] text-foreground/45">Campus</dt>
            <dd className="mt-2">
              {CONTACT_META.campusLabel}. {CONTACT_META.campusAddress}
            </dd>
          </div>
        </dl>
      </div>

      <div className="md:pt-8">
        <ContactForm />
      </div>
    </section>
  );
}
