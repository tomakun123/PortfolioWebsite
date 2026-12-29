import LinkIcon from "./LinkIcon";
import { CONTACT } from "../data/profile";

const link = "group inline-flex items-center gap-2 py-2 underline decoration-2 underline-offset-4 hover:text-leaf";

// Closes every redesigned page, in the same navy as the Projects band
export default function ContactFooter() {
  return (
    <footer id="contact" className="bg-navy text-white">
      <div className="mx-auto flex max-w-[1248px] flex-wrap items-end justify-between gap-x-10 gap-y-6 px-6 py-14">
        <div>
          <h2 className="text-4xl font-[650] tracking-tight sm:text-[2.875rem]">Get in touch</h2>
          <a href={`mailto:${CONTACT.email}`} className={`mt-2 text-xl font-semibold sm:text-2xl ${link}`}>
            <LinkIcon name="email" />
            {CONTACT.email}
          </a>
        </div>

        <nav aria-label="Contact links" className="flex flex-wrap gap-x-6 font-semibold sm:text-lg">
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className={link}>
            <LinkIcon name="linkedin" />
            LinkedIn
          </a>
          <a href={CONTACT.github} target="_blank" rel="noreferrer" className={link}>
            <LinkIcon name="github" />
            GitHub
          </a>
          <a href={CONTACT.resume} download={CONTACT.resumeFileName} className={link}>
            <LinkIcon name="resume" />
            Resume
          </a>
        </nav>
      </div>
    </footer>
  );
}
