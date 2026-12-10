import { SPONSOR_FAQS } from "@/data/sponsors";

export function SponsorFaq() {
  return (
    <section className="px-6 pb-40 md:px-10">
      <div className="grid gap-16 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="font-body text-xs uppercase tracking-[0.22em] text-jade">Questions</p>
          <h2 className="mt-4 font-display text-5xl uppercase leading-[0.9]">Sponsor FAQ</h2>
        </div>
        <ul className="flex flex-col border-t border-foreground/15">
          {SPONSOR_FAQS.map((faq) => (
            <li key={faq.id} className="border-b border-foreground/15">
              <details className="group py-7">
                <summary
                  data-cursor="action"
                  className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-2xl uppercase leading-tight transition-colors hover:text-ember [&::-webkit-details-marker]:hidden"
                >
                  {faq.question}
                  <span aria-hidden className="text-3xl text-ember transition-transform duration-500 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-5 max-w-3xl text-lg leading-relaxed text-foreground/65">{faq.answer}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
