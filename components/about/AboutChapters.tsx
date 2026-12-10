import { Reveal } from "@/components/site/Reveal";
import { ABOUT_CHAPTERS } from "@/data/about";

export function AboutChapters() {
  return (
    <section className="grid gap-16 px-6 py-32 md:grid-cols-[1fr_1.4fr] md:px-10 md:py-44">
      <div className="md:sticky md:top-40 md:self-start">
        <p className="font-body text-xs uppercase tracking-[0.22em] text-jade">Chapters of one day</p>
        <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5.5rem)] uppercase leading-[0.9]">
          From sunrise to the last chorus
        </h2>
      </div>

      <ol className="flex flex-col">
        {ABOUT_CHAPTERS.map((chapter, index) => (
          <Reveal key={chapter.id} delay={index * 0.05}>
            <li className="grid gap-4 border-t border-foreground/15 py-12 md:grid-cols-[auto_1fr] md:gap-10">
              <span className="font-display text-5xl text-ember md:text-6xl">0{index + 1}</span>
              <div className="flex flex-col gap-4">
                <span className="font-body text-xs uppercase tracking-[0.18em] text-jade">{chapter.time}</span>
                <h3 className="font-display text-3xl uppercase leading-none md:text-5xl">{chapter.title}</h3>
                <p className="max-w-lg text-lg leading-relaxed text-foreground/70">{chapter.body}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
