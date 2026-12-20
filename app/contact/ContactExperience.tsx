"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Copy,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { RouteIntro } from "@/components/MotionSystem";
import { Button } from "@/components/ui";
import {
  CONTACT_META,
  COORDINATOR_CONTACTS,
  FACULTY_COORDINATORS,
  INQUIRY_TOPICS,
  SITE_CONFIG,
  SPONSOR_FORM_URL,
  type CoordinatorContact,
} from "@/data/site";
import { MOTION_TOKENS } from "@/lib/motion";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils";

const getWhatsAppHref = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;

const [officialDesk, ...festCoordinators] = COORDINATOR_CONTACTS;

function ContactChannels({ contact }: { contact: CoordinatorContact }) {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-ink">
      <a
        href={`mailto:${contact.email}`}
        className="inline-flex items-center gap-1.5 transition-colors hover:text-[#d9381e]"
      >
        <Mail className="h-4 w-4 text-[#d9381e]" />
        {contact.email}
      </a>
      {contact.phone && (
        <span className="inline-flex items-center gap-1.5">
          <a
            href={getWhatsAppHref(contact.phone)}
            {...EXTERNAL_LINK_PROPS}
            aria-label={`Chat with ${contact.name} on WhatsApp`}
            title="WhatsApp"
            className="inline-flex items-center text-[#d9381e] transition-colors hover:text-ink"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <a
            href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
            className="inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-[#d9381e]"
          >
            <Phone className="h-4 w-4 text-[#d9381e]" />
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
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (name.trim().length < 2) nextErrors.name = "Please enter at least 2 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      nextErrors.message =
        "Please add at least 10 characters so our coordinators can reply clearly.";
    }

    setErrors(nextErrors);
    setSubmitError(null);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setSubmitError(
          data.error ||
            `Could not send your message right now. Please email ${SITE_CONFIG.contactEmail}.`
        );
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError(
        `Network error while sending your message. Please email ${SITE_CONFIG.contactEmail}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative overflow-x-clip bg-bg text-ink">
      {/* Matching Events Page Warm Halos & Concentric Acoustic Rings */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-1/3 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75 blur-[130px]"
          style={{ background: "radial-gradient(circle, rgba(235, 94, 40, 0.22), transparent 70%)" }}
        />
        <div
          className="absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full opacity-75 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(230,59,34,0.22), transparent 72%)" }}
        />
        <div
          className="absolute -right-24 bottom-1/4 h-[420px] w-[420px] rounded-full opacity-80 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(245,184,65,0.28), transparent 72%)" }}
        />
        <div className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/[0.08] lg:h-[780px] lg:w-[780px]" />
        <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/[0.15] lg:h-[560px] lg:w-[560px]" />
      </div>

      <RouteIntro
        variant="horizon-line"
        chapterCode="07"
        label="Dispatch Desk"
      />

      <section className="relative z-10 mx-auto max-w-[1360px] px-4 pb-16 pt-24 sm:px-6 sm:pt-28 lg:px-10">
        <div className="flex flex-col items-center border-b border-[#18110f]/15 pb-8 text-center lg:items-start lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#18110f] bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#fcf6ea] shadow-[3px_3px_0_#18110f]">
            {CONTACT_META.responseTime}
          </span>
          <h1
            className="mt-4 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-ink"
            style={{ fontSize: "clamp(2.8rem, 6vw, 5.2rem)" }}
          >
            Contact Us.
          </h1>
          <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-ink-muted sm:text-base">
            Direct correspondence for event participation, brand partnerships, stage logistics, or press passes.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Correspondence Form & Campus Beacon */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="rounded-3xl border-2 border-[#18110f] bg-surface p-6 shadow-[6px_6px_0_#18110f] sm:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, ease: MOTION_TOKENS.easings.enter }}
                  className="relative flex min-h-[340px] flex-col items-center justify-center text-center"
                >
                  <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-dashed border-[#d9381e] bg-[#d9381e]/10">
                    <CheckCircle2 className="h-10 w-10 text-[#d9381e]" aria-hidden="true" />
                    <span className="absolute -bottom-3 rounded-full border border-[#18110f] bg-[#1b1514] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#f5b841]">
                      DISPATCHED
                    </span>
                  </div>
                  <h2 className="mt-6 font-display text-3xl font-bold text-ink">
                    Dispatch Received, {name}.
                  </h2>
                  <p className="mt-2 max-w-md text-sm text-ink-muted">
                    Your note regarding <strong className="text-ink">{topic}</strong> has been sent to{" "}
                    <strong className="text-ink">{SITE_CONFIG.contactEmail}</strong>, and an acknowledgement email has been sent to{" "}
                    <strong className="text-ink">{email}</strong>.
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
                      className="rounded-full border-2 border-[#18110f] bg-bg px-5 py-2.5 text-xs font-semibold text-ink hover:bg-[#1b1514] hover:text-[#fcf6ea]"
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
                        className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#d9381e]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aditi Sen / Brand Team"
                        className="mt-2 w-full border-b-2 border-[#18110f]/30 bg-transparent py-2.5 text-base font-medium text-ink placeholder:text-ink-subtle focus:border-[#d9381e] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-[#d9381e]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#d9381e]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="partnerships@company.com"
                        className="mt-2 w-full border-b-2 border-[#18110f]/30 bg-transparent py-2.5 text-base font-medium text-ink placeholder:text-ink-subtle focus:border-[#d9381e] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-[#d9381e]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#d9381e]"
                    >
                      Inquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-2 w-full border-b-2 border-[#18110f]/30 bg-surface px-2 py-2.5 text-base font-medium text-ink focus:border-[#d9381e] focus:outline-none"
                    >
                      {INQUIRY_TOPICS.map((t) => (
                        <option key={t} value={t} className="bg-surface text-ink">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#d9381e]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your brand activation goals, visiting team size, or question…"
                      className="mt-2 w-full resize-none border-b-2 border-[#18110f]/30 bg-transparent py-2.5 text-base font-medium text-ink placeholder:text-ink-subtle/70 focus:border-[#d9381e] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-[#d9381e]">{errors.message}</p>
                    )}
                  </div>

                  {submitError && (
                    <p
                      role="alert"
                      className="rounded-xl border border-[#d9381e]/40 bg-[#d9381e]/10 px-4 py-3 text-xs font-semibold text-[#d9381e]"
                    >
                      {submitError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-center gap-4 pt-2 sm:justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                      <Clock className="h-3.5 w-3.5 text-[#d9381e]" aria-hidden="true" />
                      {CONTACT_META.officeHours}
                    </span>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-full border-2 border-[#18110f] bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#fcf6ea] shadow-[4px_4px_0_#18110f] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      {submitting ? "Sending..." : "Send Dispatch"}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Campus Address & Google Maps Espresso Card */}
            <div className="relative flex flex-1 flex-col justify-between gap-5 overflow-hidden rounded-3xl border-2 border-[#18110f] bg-[#1b1514] p-6 text-[#fcf6ea] shadow-[8px_8px_0_#d9381e]">
              <Image
                src="/images/drive/singing-flute-mckvie.webp"
                alt="MCKV Institute of Engineering campus courtyard"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover opacity-30"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1b1514] via-[#1b1514]/70 to-transparent"
              />
              <div className="relative z-10 space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5b841] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#18110f]">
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
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-4 py-2 text-xs font-bold text-[#fcf6ea] transition-transform hover:scale-[1.03]"
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Open Campus on Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={CONTACT_META.collegeWebsiteUrl}
                    {...EXTERNAL_LINK_PROPS}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#fcf6ea]/30 bg-[#1b1514]/75 px-4 py-2 text-xs font-semibold text-[#fcf6ea] transition-colors hover:border-[#f5b841] hover:text-[#f5b841]"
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
                      className="rounded-full border border-[#fcf6ea]/25 px-3 py-1 text-xs text-[#fcf6ea]/85 hover:border-[#f5b841] hover:text-[#f5b841]"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="relative z-10 min-h-[240px] w-full flex-1 overflow-hidden rounded-2xl border border-[#fcf6ea]/20 bg-[#120d0c] shadow-inner">
                <iframe
                  title="MCKV Institute of Engineering Campus Map"
                  src="https://maps.google.com/maps?q=MCKV+Institute+of+Engineering,+243+G.T.+Road+(North),+Liluah,+Howrah&ll=22.619495,88.3482356&z=16&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[240px] w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Direct Coordinator Desk */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-3xl border-2 border-[#18110f] bg-surface p-6 shadow-[4px_4px_0_#18110f]">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#d9381e]">
                Direct Partnership Email
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <span className="break-all font-display text-lg font-bold text-ink">
                  {SITE_CONFIG.contactEmail}
                </span>
                <button
                  type="button"
                  onClick={() => void copyMainEmail()}
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#18110f] bg-bg px-3.5 py-1.5 text-xs font-bold text-ink shadow-[2px_2px_0_#18110f] transition-colors hover:bg-[#1b1514] hover:text-[#f5b841]"
                >
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            {officialDesk && (
              <div className="rounded-3xl border-2 border-[#18110f] bg-surface p-6 shadow-[4px_4px_0_#18110f]">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#d9381e]">
                  {officialDesk.role}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-ink">
                  {officialDesk.name}
                </h2>
                {officialDesk.focus && (
                  <p className="mt-1 text-xs text-ink-muted">{officialDesk.focus}</p>
                )}
                <div className="mt-4">
                  <ContactChannels contact={officialDesk} />
                </div>
              </div>
            )}

            <div className="rounded-3xl border-2 border-[#18110f] bg-surface p-6 shadow-[5px_5px_0_#18110f]">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#d9381e]">
                Faculty Coordinators
              </p>
              <div className="mt-4 divide-y divide-[#18110f]/12">
                {FACULTY_COORDINATORS.map((fc) => (
                  <div key={fc.id} className="py-4 first:pt-1 last:pb-1">
                    <h3 className="font-display text-xl font-bold text-ink">{fc.name}</h3>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-sm font-medium">
                      <a
                        href={`tel:${fc.phone.replace(/[^\d+]/g, "")}`}
                        className="inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-[#d9381e]"
                      >
                        <Phone className="h-4 w-4 text-[#d9381e]" aria-hidden="true" />
                        {fc.phone}
                      </a>
                      <a
                        href={getWhatsAppHref(fc.phone)}
                        {...EXTERNAL_LINK_PROPS}
                        aria-label={`Chat with ${fc.name} on WhatsApp`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#d9381e] transition-colors hover:text-ink"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-1 flex-col rounded-3xl border-2 border-[#18110f] bg-surface p-6 shadow-[5px_5px_0_#18110f]">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#d9381e]">
                Direct Contacts
              </p>
              <div className="mt-4 flex flex-1 flex-col divide-y divide-[#18110f]/12">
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
