import { Reveal } from "@/components/site/Reveal";
import { SplitWords } from "@/components/site/SplitWords";
import { TiltCard } from "@/components/site/TiltCard";
import { TEAM_DATA, TEAM_GROUPS, type TeamMember } from "@/data/team";

function initialsOf(name: string) {
  return name
    .replace(/^(Dr\.|Prof\.)\s+/, "")
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <TiltCard className="h-full">
      <article className="group flex h-full flex-col gap-6 border-t border-foreground/15 pt-6">
        <div
          aria-hidden
          className="flex aspect-[4/5] items-center justify-center overflow-hidden rounded-md bg-surface transition-colors duration-700 group-hover:bg-ember"
        >
          <span className="font-display text-7xl uppercase text-foreground/25 transition-colors duration-700 group-hover:text-on-ember md:text-8xl">
            {initialsOf(member.name)}
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="font-display text-3xl uppercase leading-none">{member.name}</h3>
          <p className="text-foreground/70">{member.role}</p>
          {member.department && <p className="font-body text-xs uppercase tracking-[0.14em] text-jade">{member.department}</p>}
        </div>
        <ul className="mt-auto flex gap-4 font-body text-xs uppercase tracking-[0.14em] text-foreground/50">
          {member.linkedin && (
            <li>
              <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ember">
                LinkedIn
              </a>
            </li>
          )}
          {member.instagram && (
            <li>
              <a href={member.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ember">
                Instagram
              </a>
            </li>
          )}
        </ul>
      </article>
    </TiltCard>
  );
}

export function TeamGrid() {
  return (
    <>
      <section className="px-6 pb-24 pt-40 md:px-10">
        <p className="font-body text-xs uppercase tracking-[0.22em] text-jade">The people behind it</p>
        <h1 className="mt-6 font-display text-[clamp(4rem,14vw,13rem)] uppercase leading-[0.85]">
          <SplitWords text="Team" immediate stagger={0.12} />
        </h1>
      </section>

      {TEAM_GROUPS.map((group) => {
        const members = TEAM_DATA.filter((member) => member.group === group);
        return (
          <section key={group} aria-labelledby={`group-${group}`} className="px-6 pb-28 md:px-10">
            <Reveal>
              <h2 id={`group-${group}`} className="mb-12 font-display text-4xl uppercase leading-none md:text-5xl">
                {group}
              </h2>
            </Reveal>
            <ul className="grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
              {members.map((member, index) => (
                <Reveal key={member.id} delay={index * 0.05}>
                  <li className="h-full">
                    <MemberCard member={member} />
                  </li>
                </Reveal>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
