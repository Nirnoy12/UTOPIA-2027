"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useSkin } from "@/components/skins/SkinProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONTACT_META, COORDINATOR_CONTACTS, INQUIRY_TOPICS } from "@/data/contact";
import { SITE_CONFIG, SPONSOR_FORM_URL } from "@/data/site";
import { stampLand, useDeviceCapabilities } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactExperience() {
  const { skin } = useSkin();
  const { prefersReducedMotion } = useDeviceCapabilities();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const postmarkRef = useRef<HTMLDivElement>(null);
  const Divider = skin.motifs.Divider;

  useEffect(() => {
    if (!submitted || !postmarkRef.current || prefersReducedMotion) return;
    const tl = stampLand(postmarkRef.current, 0.04);
    return () => {
      tl.kill();
    };
  }, [submitted, prefersReducedMotion]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name or brand representative name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid work or personal email address.";
    }
    if (message.trim().length < 15) {
      next.message = "Please include at least 15 characters so our team can respond clearly.";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  return (
    <div>
      <section className="border-b border-ink bg-bg pb-12 pt-12 sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="The Postcard Desk • Contact & Partnerships"
            title="Write to the festival team."
            description="A quieter corner for brand partnership questions, vendor booths, and visiting college contingent inquiries. For direct sponsorship registration, use the Sponsor Form anytime."
          />
        </div>
      </section>

      <Divider />

      <section className="mx-auto max-w-container px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Calm Postcard Dispatch Form */}
          <div className="lg:col-span-7">
            <Card elevation={3} className="relative overflow-hidden border-2 border-ink p-6 sm:p-8">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="relative flex flex-col items-start gap-5 py-8"
                >
                  {/* Animated "DISPATCHED" Circular Postmark Stamp */}
                  <div
                    ref={postmarkRef}
                    className="inline-flex h-20 w-20 -rotate-12 flex-col items-center justify-center rounded-full border-2 border-dashed border-accent bg-accent-soft text-center"
                  >
                    <CheckCircle2 className="h-5 w-5 text-accent" aria-hidden="true" />
                    <span className="mt-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-accent">
                      DISPATCHED
                    </span>
                  </div>

                  <div className="space-y-2">
                    <Badge variant="highlight">Postcard Validated (Frontend Preview)</Badge>
                    <h2 className="font-display text-2xl font-bold text-ink">
                      Thank you, {name.trim()} — message checked cleanly.
                    </h2>
                    <p className="max-w-lg text-sm leading-relaxed text-ink-muted">
                      This frontend-only preview validates inquiries on the client without storing
                      or emailing data. For active 2027 sponsorship commitments right now, use our
                      official Google Form below.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Button href={SPONSOR_FORM_URL} external variant="primary" size="md">
                      Become a Sponsor
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Button
                      variant="outline"
                      size="md"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setMessage("");
                      }}
                    >
                      Send Another Postcard
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6" data-cursor="hide">
                  <div className="flex items-center justify-between border-b border-dashed border-border-strong pb-4">
                    <h2 className="font-display text-2xl font-bold text-ink">Festival Dispatch Form</h2>
                    <span className="font-mono text-xs text-ink-muted">
                      {CONTACT_META.responseTime}
                    </span>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
                        Your Name / Organization
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        placeholder="Aarav Mehta — Brand Partnerships"
                        className={cn(
                          "h-11 w-full rounded-sm border-b-2 bg-bg px-3.5 text-sm text-ink placeholder:text-ink-subtle transition-colors focus:outline-none",
                          errors.name
                            ? "border-status-error"
                            : "border-ink/40 focus:border-accent"
                        )}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="text-xs text-status-error">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="block text-sm font-medium text-ink">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        placeholder="partnerships@company.com"
                        className={cn(
                          "h-11 w-full rounded-sm border-b-2 bg-bg px-3.5 text-sm text-ink placeholder:text-ink-subtle transition-colors focus:outline-none",
                          errors.email
                            ? "border-status-error"
                            : "border-ink/40 focus:border-accent"
                        )}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="text-xs text-status-error">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-topic" className="block text-sm font-medium text-ink">
                      Inquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="h-11 w-full rounded-sm border-b-2 border-ink/40 bg-bg px-3.5 text-sm text-ink focus:border-accent focus:outline-none"
                    >
                      {INQUIRY_TOPICS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      placeholder="Share your brand objectives, booth inquiry, or college contingent question..."
                      className={cn(
                        "w-full rounded-sm border-b-2 bg-bg p-3.5 text-sm text-ink placeholder:text-ink-subtle transition-colors focus:outline-none",
                        errors.message
                          ? "border-status-error"
                          : "border-ink/40 focus:border-accent"
                      )}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="text-xs text-status-error">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <Button type="submit" variant="primary" size="lg">
                      Dispatch Message
                    </Button>
                    <a
                      href={SPONSOR_FORM_URL}
                      {...EXTERNAL_LINK_PROPS}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
                    >
                      Direct Sponsor Google Form
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </form>
              )}
            </Card>
          </div>

          {/* Direct Coordinators & Illustrated Venue Map Placeholder */}
          <div className="space-y-6 lg:col-span-5">
            {COORDINATOR_CONTACTS.map((coord) => (
              <Card key={coord.id} elevation={1} className="space-y-3 border border-ink/70">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                    {coord.role}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-ink">{coord.name}</h2>
                  <p className="mt-1 text-xs text-ink-muted">{coord.focus}</p>
                </div>
                <div className="space-y-2 border-t border-border pt-3 text-sm text-ink-muted">
                  <p className="inline-flex items-center gap-2">
                    <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                    <a href={`mailto:${coord.email}`} className="hover:text-ink">
                      {coord.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>{coord.phone}</span>
                  </p>
                </div>
              </Card>
            ))}

            <Card elevation={2} className="space-y-4 border-2 border-ink">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="tba" className="whitespace-nowrap">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  Venue Map: TBA
                </Badge>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
                  <Clock className="h-3 w-3 shrink-0 text-accent" aria-hidden="true" />
                  {CONTACT_META.officeHours}
                </span>
              </div>

              <div className="bg-broadsheet-grid relative flex aspect-[16/9] flex-col items-center justify-center rounded-md border border-dashed border-ink/50 bg-bg p-6 text-center">
                <MapPin className="h-7 w-7 text-accent" aria-hidden="true" />
                <p className="mt-2 font-display text-base font-bold text-ink">
                  {CONTACT_META.campusLabel}
                </p>
                <p className="mt-1 max-w-xs text-xs text-ink-muted">
                  {CONTACT_META.campusAddress}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {SITE_CONFIG.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    {...EXTERNAL_LINK_PROPS}
                    className="inline-flex items-center gap-1 rounded-pill border border-ink px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-accent hover:text-accent-ink"
                  >
                    {s.label}: {s.handle}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
