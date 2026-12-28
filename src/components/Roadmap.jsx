import AncadArt from "./art/AncadArt";
import EqualExpertsArt from "./art/EqualExpertsArt";
import GameOnArt from "./art/GameOnArt";
import { WORKS, EDUCATION } from "../data/works";
import { renderEmphasis } from "../utils/renderEmphasis";

const ROLES = WORKS.filter((w) => !w.other);

// Matches `id` in src/data/works.js. A job without an entry gets no picture.
const ART = {
  ancad: AncadArt,
  "equal-experts-swe": EqualExpertsArt,
  "gameon-scheduler-sde": GameOnArt,
};

// Each stop draws the line down to the next one, so the line always fits
const stop =
  "relative pl-12 sm:pl-16 before:absolute before:bottom-0 before:left-[10px] before:top-4 before:w-1.5 before:bg-cobalt sm:before:left-[13px] sm:before:w-2";
const dot =
  "absolute left-0 top-0 size-[26px] rounded-full border-[6px] border-cobalt sm:size-[34px] sm:border-8";

function Job({ w }) {
  const Art = ART[w.id];

  return (
    <li
      className={`${stop} grid gap-x-11 gap-y-5 pb-14 ${
        Art ? "lg:grid-cols-[180px_1fr_300px] xl:grid-cols-[180px_1fr_400px]" : "lg:grid-cols-[180px_1fr]"
      }`}
    >
      <span aria-hidden="true" className={`${dot} ${w.current ? "bg-leaf" : "bg-white"}`} />

      <p className="leading-snug">
        <span className="block font-semibold sm:text-lg">{w.date}</span>
        {w.location && <span className="text-muted">{w.location}</span>}
      </p>

      <div>
        {/* The heading below names the company, so the logo is decorative */}
        {w.logoDark ? (
          <img src={w.logoDark} alt="" className="h-9 max-w-48 object-contain object-left" />
        ) : (
          <p aria-hidden="true" className="text-3xl font-[650] leading-9 tracking-tight">
            {w.company}
          </p>
        )}

        <h3 className="mt-3 text-xl font-semibold leading-snug">
          {w.role}
          <span className={w.logoDark ? "" : "sr-only"}>, {w.company}</span>
        </h3>

        <ul className="mt-2.5 list-disc space-y-2 pl-5 sm:text-lg sm:leading-normal">
          {w.highlights.map((h) => (
            <li key={h}>{renderEmphasis(h, "font-semibold")}</li>
          ))}
        </ul>

        <p className="mt-3 text-muted">{w.stack.join(", ")}</p>
      </div>

      {Art && (
        <figure className="max-w-md lg:max-w-none">
          <Art />
          <figcaption className="mt-2 text-sm text-muted">{w.artCaption}</figcaption>
        </figure>
      )}
    </li>
  );
}

// Experience: one line through every job, newest first, ending at school
export default function Roadmap() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      aria-labelledby="experience-heading"
      className="mx-auto max-w-[1248px] scroll-mt-6 px-6 pb-16 outline-none sm:pb-20"
    >
      <h2 id="experience-heading" className="text-4xl font-[650] tracking-tight sm:text-[2.875rem]">
        Experience
      </h2>

      <ol className="mt-10 sm:mt-12">
        {ROLES.map((w) => (
          <Job key={w.id} w={w} />
        ))}

        <li className="relative pl-12 sm:pl-16">
          <span aria-hidden="true" className={`${dot} bg-cobalt`} />
          <h3 className="text-xl font-[650] leading-snug sm:text-2xl">{EDUCATION.school}</h3>
          <p className="mt-1 sm:text-lg">{EDUCATION.degree}</p>
          <p className="text-muted">
            {EDUCATION.date}, GPA {EDUCATION.gpa}
          </p>
        </li>
      </ol>
    </section>
  );
}
