import { SKILL_GROUPS } from "../data/skills";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      tabIndex={-1}
      aria-labelledby="skills-heading"
      className="mx-auto max-w-[1248px] px-6 py-16 outline-none sm:py-[4.5rem]"
    >
      <h2 id="skills-heading" className="sr-only">
        Skills
      </h2>
      <div className="grid gap-x-9 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_GROUPS.map((g) => (
          <div key={g.title}>
            <h3 className="text-xl font-semibold">{g.title}</h3>
            <p className="mt-1.5 sm:text-lg sm:leading-normal">{g.skills.join(", ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
