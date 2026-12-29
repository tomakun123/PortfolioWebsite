import { Link } from "react-router-dom";
import { QubitMark, NetworkMark } from "./HeaderMarks";
import { PROFILE, CONTACT } from "../data/profile";

// Home page sections, plus the Projects page
const NAV = [
  { to: "/#experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/#skills", label: "Skills" },
];

const linkClass = "py-2 underline-offset-4 hover:underline";

// Stays at the top while the page scrolls under it. Its height is repeated in
// src/index.css (scroll-padding-top) so section links don't land behind it.
export default function SiteHeader() {
  return (
    <header className="header-line sticky top-0 z-40 border-b border-coal/15 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1248px] items-center justify-between gap-x-4 px-6 font-semibold sm:h-22 sm:text-lg">
        <Link to="/" className="flex items-center gap-2.5 py-2 sm:gap-3">
          <QubitMark className="h-8 sm:h-11" />
          <NetworkMark className="hidden h-7 min-[22.5rem]:block sm:h-10" />
          {/* Phones have no room for the name, and it is the big heading below */}
          <span className="sr-only text-2xl font-[650] tracking-tight md:not-sr-only md:ml-1 lg:text-[1.75rem]">
            {PROFILE.shortName}
          </span>
        </Link>

        <nav aria-label="Main" className="flex gap-x-4 sm:gap-x-8">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className={linkClass}>
              {n.label}
            </Link>
          ))}
          <a href={CONTACT.resume} download={CONTACT.resumeFileName} className={`hidden sm:block ${linkClass}`}>
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
