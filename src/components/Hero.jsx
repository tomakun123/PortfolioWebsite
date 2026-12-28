import LinkIcon from "./LinkIcon";
import { PROFILE, CONTACT } from "../data/profile";
import { renderEmphasis } from "../utils/renderEmphasis";

const textLink =
  "group inline-flex items-center gap-2 py-2 underline decoration-2 underline-offset-4 hover:text-cobalt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-[1248px] items-center gap-10 px-6 pb-16 pt-6 md:grid-cols-[1fr_240px] md:pb-20 md:pt-8 lg:grid-cols-[1fr_310px] lg:gap-16">
      <div>
        <h1 className="text-[clamp(2.5rem,6vw,4.625rem)] font-[650] leading-none tracking-[-0.035em]">
          {PROFILE.nameLines.map((line) => (
            <span key={line} className="block">
              {line}{" "}
            </span>
          ))}
        </h1>

        <p className="mt-6 max-w-[43rem] text-2xl leading-tight tracking-tight sm:text-[1.75rem]">
          {renderEmphasis(PROFILE.intro, "font-semibold text-cobalt")}
        </p>

        <dl className="mt-6 space-y-2.5 sm:space-y-1.5 sm:text-lg">
          {PROFILE.facts.map((f) => (
            <div key={f.label} className="sm:grid sm:grid-cols-[5rem_1fr]">
              <dt className="text-muted">{f.label}</dt>
              <dd className="font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold sm:text-lg">
          <a
            href={CONTACT.resume}
            download={CONTACT.resumeFileName}
            className="group inline-flex items-center gap-2.5 bg-cobalt px-6 py-3.5 text-white hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
          >
            <LinkIcon name="resume" />
            Download resume
          </a>
          {/* Kept together so one link never wraps alone */}
          <div className="flex flex-wrap gap-x-6">
            <a href={`mailto:${CONTACT.email}`} className={textLink}>
              <LinkIcon name="email" className="size-[1.2em] text-cobalt" />
              <span className="sm:hidden">Email</span>
              <span className="hidden sm:inline">{CONTACT.email}</span>
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className={textLink}>
              <LinkIcon name="linkedin" className="size-[1.2em] text-cobalt" />
              LinkedIn
            </a>
            <a href={CONTACT.github} target="_blank" rel="noreferrer" className={textLink}>
              <LinkIcon name="github" className="size-[1.2em] text-cobalt" />
              GitHub
            </a>
          </div>
        </div>
      </div>

      <img
        src={PROFILE.photo}
        alt={`Portrait of ${PROFILE.name}`}
        width="310"
        height="357"
        className="aspect-[33/38] w-56 object-cover sm:w-64 md:w-full"
      />
    </section>
  );
}
