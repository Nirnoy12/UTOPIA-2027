"use client";

import { useId, useState, type FormEvent } from "react";
import { INQUIRY_TOPICS } from "@/data/contact";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

const FIELD_CLASS =
  "w-full rounded-md border border-foreground/20 bg-transparent px-4 py-3 text-foreground placeholder:text-foreground/35 transition-colors duration-300 focus:border-ember focus:outline-none";

export function ContactForm() {
  const id = useId();
  const [topic, setTopic] = useState<(typeof INQUIRY_TOPICS)[number]>(INQUIRY_TOPICS[0]);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `[${topic}] ${String(form.get("college") ?? "")}`.trim();
    const body = [
      `Name: ${String(form.get("name") ?? "")}`,
      `Email: ${String(form.get("email") ?? "")}`,
      `College: ${String(form.get("college") ?? "")}`,
      "",
      String(form.get("message") ?? ""),
    ].join("\n");
    window.location.href = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-7" aria-describedby={`${id}-note`}>
      <div className="grid gap-7 md:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="font-body text-xs uppercase tracking-[0.16em] text-foreground/60">Name</span>
          <input name="name" required autoComplete="name" className={FIELD_CLASS} placeholder="Your full name" />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-body text-xs uppercase tracking-[0.16em] text-foreground/60">Email</span>
          <input name="email" type="email" required autoComplete="email" className={FIELD_CLASS} placeholder="you@college.edu" />
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="font-body text-xs uppercase tracking-[0.16em] text-foreground/60">College</span>
        <input name="college" autoComplete="organization" className={FIELD_CLASS} placeholder="Your institution" />
      </label>
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 font-body text-xs uppercase tracking-[0.16em] text-foreground/60">Topic</legend>
        <div className="flex flex-wrap gap-2">
          {INQUIRY_TOPICS.map((item) => {
            const selected = item === topic;
            return (
              <label key={item} className="cursor-pointer">
                <input
                  type="radio"
                  name="topic"
                  value={item}
                  checked={selected}
                  onChange={() => setTopic(item)}
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    "inline-block rounded-full border px-4 py-2 font-body text-xs uppercase tracking-[0.12em] transition-colors duration-300 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ember",
                    selected ? "border-ember bg-ember text-on-ember" : "border-foreground/25 text-foreground/70 hover:border-foreground/60",
                  )}
                >
                  {item}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <label className="flex flex-col gap-2">
        <span className="font-body text-xs uppercase tracking-[0.16em] text-foreground/60">Message</span>
        <textarea name="message" required rows={6} className={FIELD_CLASS} placeholder="Tell us what you have in mind" />
      </label>
      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          data-cursor="action"
          className="rounded-full bg-ember px-8 py-4 font-body text-sm uppercase tracking-[0.14em] text-on-ember transition-transform duration-500 hover:-translate-y-0.5"
        >
          Send message
        </button>
        <p id={`${id}-note`} role="status" className="text-sm text-foreground/60">
          {submitted
            ? "Your email app should open with the message filled in. If it did not, write to us directly."
            : "This opens your email app with the details filled in."}
        </p>
      </div>
    </form>
  );
}
