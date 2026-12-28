import { TechLogo } from "./TechLogos";
import { SKILL_GROUPS, SPOKEN_LANGUAGES } from "../data/skills";

const row = "grid gap-x-8 gap-y-4 border-t border-coal/20 py-6 sm:grid-cols-[212px_1fr]";
const label = "text-xl font-semibold leading-snug text-cobalt";
const columns = "grid grid-cols-2 gap-x-4 gap-y-4 md:grid-cols-3 xl:grid-cols-4";

// Same layout as Education: heading on the left, one ruled row per group
export default function SkillsSection() {
  return (
    <section
      id="skills"
      tabIndex={-1}
      aria-labelledby="skills-heading"
      className="mx-auto grid max-w-[1248px] gap-x-11 gap-y-7 px-6 py-16 outline-none sm:py-20 lg:grid-cols-[250px_1fr]"
    >
      <h2 id="skills-heading" className="text-4xl font-[650] tracking-tight sm:text-[2.875rem]">
        Skills
      </h2>

      <div className="border-b border-coal/20 lg:mt-2">
        {SKILL_GROUPS.map((g) => (
          <div key={g.title} className={row}>
            <h3 className={label}>{g.title}</h3>
            <ul className={columns}>
              {g.skills.map((name) => (
                <li key={name} className="flex items-center gap-2.5 font-semibold">
                  <TechLogo name={name} size="size-6" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className={row}>
          <h3 className={label}>I speak</h3>
          <ul className={columns}>
            {SPOKEN_LANGUAGES.map((l) => (
              <li key={l.name}>
                <span className="block font-semibold">{l.name}</span>
                <span className="text-muted">{l.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
