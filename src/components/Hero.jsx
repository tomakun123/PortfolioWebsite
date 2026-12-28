import { PROFILE, CONTACT } from "../data/profile";

const textLink =
  "py-2 underline decoration-2 underline-offset-4 hover:text-cobalt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-[1248px] items-center gap-10 px-6 pb-16 pt-6 md:grid-cols-[1fr_minmax(0,330px)] md:gap-16 md:pb-20 md:pt-10 lg:gap-20">
      <div>
        <h1 className="text-[clamp(2.5rem,6vw,4.625rem)] font-[650] leading-none tracking-[-0.035em]">
          {PROFILE.nameLines.map((line) => (
            <span key={line} className="block">
              {line}{" "}
            </span>
          ))}
        </h1>

        <p className="mt-6 max-w-[42rem] text-lg leading-snug sm:text-[1.4375rem]">{PROFILE.intro}</p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold sm:text-lg">
          <a
            href={CONTACT.resume}
            download={CONTACT.resumeFileName}
            className="bg-cobalt px-6 py-3.5 text-white hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
          >
            Download resume
          </a>
          <a href={`mailto:${CONTACT.email}`} className={textLink}>
            {CONTACT.email}
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className={textLink}>
            LinkedIn
          </a>
          <a href={CONTACT.github} target="_blank" rel="noreferrer" className={textLink}>
            GitHub
          </a>
        </div>
      </div>

      <img
        src={PROFILE.photo}
        alt={`Portrait of ${PROFILE.name}`}
        width="330"
        height="380"
        className="aspect-[33/38] w-56 object-cover sm:w-64 md:w-full"
      />
    </section>
  );
}
