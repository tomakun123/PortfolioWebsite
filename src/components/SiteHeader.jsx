import { Link } from "react-router-dom";
import { PROFILE, CONTACT } from "../data/profile";

// Sections of the home page
const NAV = [
  { to: "/#experience", label: "Experience" },
  { to: "/#projects", label: "Projects" },
  { to: "/#skills", label: "Skills" },
];

const linkClass = "py-2 underline-offset-4 hover:underline";

export default function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-[1248px] flex-wrap items-center justify-between gap-x-8 px-6 py-4 font-semibold sm:py-5">
      <Link to="/" className={linkClass}>
        {PROFILE.shortName}
      </Link>

      <nav aria-label="Main" className="flex flex-wrap gap-x-4 sm:gap-x-8">
        {NAV.map((n) => (
          <Link key={n.to} to={n.to} className={linkClass}>
            {n.label}
          </Link>
        ))}
        <a href={CONTACT.resume} download={CONTACT.resumeFileName} className={linkClass}>
          Resume
        </a>
      </nav>
    </header>
  );
}
