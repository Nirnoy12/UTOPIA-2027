"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Clock, Copy, Globe, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { Button } from "@/components/ui/Button";
import { CONTACT_META, COORDINATOR_CONTACTS, INQUIRY_TOPICS, type CoordinatorContact } from "@/data/contact";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import { MOTION_TOKENS } from "@/lib/motion";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils";

const getWhatsAppHref = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;

const [officialDesk, ...festCoordinators] = COORDINATOR_CONTACTS;

function ContactChannels({ contact }: { contact: CoordinatorContact }) {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-ink">
      <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-1.5 hover:text-accent">
        <Mail className="h-4 w-4 text-accent" />
        {contact.email}
      </a>
      {contact.phone && (
        <span className="inline-flex items-center gap-1.5">
          <a
            href={getWhatsAppHref(contact.phone)}
            {...EXTERNAL_LINK_PROPS}
            aria-label={`Chat with ${contact.name} on WhatsApp`}
            title="WhatsApp"
            className="inline-flex items-center text-accent hover:text-ink"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <a
            href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
            className="inline-flex items-center gap-1.5 text-ink-muted hover:text-accent"
          >
            <Phone className="h-4 w-4 text-accent" />
            {contact.phone}
          </a>
        </span>
      )}
    </div>
  );
}

export function ContactExperience() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyMainEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (name.trim().length < 2) nextErrors.name = "Please enter at least 2 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Please add at least 10 characters so our coordinators can reply clearly.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="overflow-x-clip bg-bg text-ink">
      <RouteIntro
        variant="horizon-line"
        chapterCode="07"
        label="Dispatch Desk"
      />

      <section className="mx-auto max-w-[1360px] px-4 pb-24 pt-28 sm:px-6 sm:pt-36 lg:px-10">
        <div className="border-b border-ink/15 pb-8">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            {CONTACT_META.responseTime}
          </span>
          <h1
            className="mt-3 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-ink"
            style={{ fontSize: "clamp(2.8rem, 6vw, 5.2rem)" }}
          >
            Contact Us.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Direct correspondence for event participation, brand partnerships, stage logistics, or press passes.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Calm Correspondence Form & Campus Beacon */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="rounded-[2rem] border border-ink/16 bg-surface-elevated p-6 shadow-elev-2 sm:p-10">
              {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: MOTION_TOKENS.easings.enter }}
                className="relative flex min-h-[340px] flex-col items-center justify-center text-center"
              >
                <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-dashed border-accent bg-accent/10">
                  <CheckCircle2 className="h-10 w-10 text-accent" aria-hidden="true" />
                  <span className="absolute -bottom-3 rounded-full bg-ink px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-highlight">
                    DISPATCHED
                  </span>
                </div>
                <h2 className="mt-6 font-display text-3xl font-bold text-ink">
                  Dispatch Received, {name}.
                </h2>
                <p className="mt-2 max-w-md text-sm text-ink-muted">
                  Your note regarding <strong className="text-ink">{topic}</strong> has been logged in our inquiry desk queue. For sponsorship MoUs, please also complete our official Sponsor Inquiry Form.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Button href={SPONSOR_FORM_URL} external variant="primary" size="md">
                    Become a Sponsor Form
                  </Button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage("");
                    }}
                    className="rounded-full border border-ink/20 px-5 py-2.5 text-xs font-semibold text-ink hover:bg-surface"
                  >
                    Send Another Note
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6" data-cursor="hide">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aditi Sen / Brand Team"
                      className="mt-2 w-full border-b-2 border-ink/25 bg-transparent py-2.5 text-base font-medium text-ink placeholder:text-ink-subtle/60 focus:border-accent focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-accent">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="partnerships@company.com"
                      className="mt-2 w-full border-b-2 border-ink/25 bg-transparent py-2.5 text-base font-medium text-ink placeholder:text-ink-subtle/60 focus:border-accent focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-accent">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-2 w-full border-b-2 border-ink/25 bg-transparent py-2.5 text-base font-medium text-ink focus:border-accent focus:outline-none"
                  >
                    {INQUIRY_TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your brand activation goals, visiting team size, or question…"
                    className="mt-2 w-full resize-none border-b-2 border-ink/25 bg-transparent py-2.5 text-base font-medium text-ink placeholder:text-ink-subtle/60 focus:border-accent focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-accent">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                    <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {CONTACT_META.officeHours}
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ink-inverted transition-colors hover:bg-accent"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    Send Dispatch
                  </button>
                </div>
              </form>
            )}
            </div>

            {/* Campus Address & Google Maps Card */}
            <div className="relative flex-1 overflow-hidden rounded-3xl border border-ink/20 bg-[#070910] p-6 text-[#fcf6ea]">
              <Image
                src="/images/art/hero-courtyard.jpg"
                alt="MCKV Institute of Engineering campus courtyard"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover opacity-35"
              />
              <div className="relative z-10 space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-highlight px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#07090f]">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  {CONTACT_META.campusLabel}
                </span>
                <p className="pt-1 text-sm leading-relaxed text-[#fcf6ea]/90">
                  {CONTACT_META.campusAddress}
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={CONTACT_META.mapsUrl}
                    {...EXTERNAL_LINK_PROPS}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#fcf6ea] px-4 py-2 text-xs font-semibold text-[#07090f] transition-colors hover:bg-highlight"
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Open Campus on Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={CONTACT_META.collegeWebsiteUrl}
                    {...EXTERNAL_LINK_PROPS}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#fcf6ea]/30 bg-[#fcf6ea]/10 px-4 py-2 text-xs font-semibold text-[#fcf6ea] transition-colors hover:border-highlight hover:text-highlight"
                  >
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    College Website
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {SITE_CONFIG.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      {...EXTERNAL_LINK_PROPS}
                      className="rounded-full border border-[#fcf6ea]/25 px-3 py-1 text-xs text-[#fcf6ea]/85 hover:border-highlight hover:text-highlight"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Direct Coordinator Desk */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-3xl border border-ink/15 bg-surface p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                Direct Partnership Email
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <span className="font-display text-lg font-bold text-ink break-all">
                  {SITE_CONFIG.contactEmail}
                </span>
                <button
                  type="button"
                  onClick={() => void copyMainEmail()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-surface-elevated px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-highlight"
                >
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            {officialDesk && (
              <div className="rounded-3xl border border-ink/15 bg-surface-elevated p-6 shadow-elev-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                  {officialDesk.role}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-ink">{officialDesk.name}</h2>
                {officialDesk.focus && (
                  <p className="mt-1 text-xs text-ink-muted">{officialDesk.focus}</p>
                )}
                <div className="mt-4">
                  <ContactChannels contact={officialDesk} />
                </div>
              </div>
            )}

            <div className="flex flex-1 flex-col rounded-3xl border border-ink/15 bg-surface-elevated p-6 shadow-elev-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                Direct Contacts
              </p>
              <div className="mt-4 flex flex-1 flex-col divide-y divide-ink/10">
                {festCoordinators.map((lead) => (
                  <div key={lead.id} className="flex flex-1 flex-col justify-center py-5">
                    <h3 className="font-display text-xl font-bold text-ink">{lead.name}</h3>
                    <div className="mt-2.5">
                      <ContactChannels contact={lead} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
