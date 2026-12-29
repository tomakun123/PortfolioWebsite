import { siGithub } from "simple-icons";

// Small icons for links, on a 24 x 24 grid
const ICONS = {
  resume: (
    <path
      fillRule="evenodd"
      d="M6.5 1.5H13V7a2.5 2.5 0 0 0 2.5 2.5H21V19.5a3 3 0 0 1-3 3H6.5a3 3 0 0 1-3-3V4.5a3 3 0 0 1 3-3ZM11.2 11.2v4.2l-1.5-1.5-1.5 1.5 4.05 4.05 4.05-4.05-1.5-1.5-1.5 1.5v-4.2ZM15 1.9 20.6 7.5H15.5a.5.5 0 0 1-.5-.5Z"
    />
  ),
  email: (
    <>
      <path d="M4.5 4h15a3.5 3.5 0 0 1 3.45 2.9L13.1 13a2 2 0 0 1-2.2 0L1.05 6.9A3.5 3.5 0 0 1 4.5 4Z" />
      <path d="M1 9.25 9.85 14.7a4 4 0 0 0 4.3 0L23 9.25V16.5a3.5 3.5 0 0 1-3.5 3.5h-15A3.5 3.5 0 0 1 1 16.5Z" />
    </>
  ),
  linkedin: (
    <path
      fillRule="evenodd"
      d="M5.5 1.5h13a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4h-13a4 4 0 0 1-4-4v-13a4 4 0 0 1 4-4ZM5.5 9.7v8.3h2.9V9.7ZM6.95 5.2a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM10.3 9.7v8.3h2.9v-4.5c0-1.1.6-1.7 1.5-1.7s1.3.65 1.3 1.7v4.5h2.9v-5c0-2.3-1.2-3.5-3.1-3.5-1.2 0-2.05.5-2.6 1.3V9.7Z"
    />
  ),
  report: (
    <path
      fillRule="evenodd"
      d="M6.5 1.5H13V7a2.5 2.5 0 0 0 2.5 2.5H21V19.5a3 3 0 0 1-3 3H6.5a3 3 0 0 1-3-3V4.5a3 3 0 0 1 3-3ZM7.5 12.5v2h9v-2ZM7.5 16.5v2h6v-2ZM15 1.9 20.6 7.5H15.5a.5.5 0 0 1-.5-.5Z"
    />
  ),
  github: <path d={siGithub.path} />,
  play: <path d="M6 3.6a1.6 1.6 0 0 1 2.4-1.4l13 8.4a1.6 1.6 0 0 1 0 2.8l-13 8.4A1.6 1.6 0 0 1 6 20.4Z" />,
  next: <path d="M3 12h17M13 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />,
  visit: <path d="M8 5h11v11M18 6 5 19" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />,
};

// Decorative, since the link text says where it goes. Tilts a little when a
// parent with the class "group" is hovered.
export default function LinkIcon({ name, className = "size-[1.2em]" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="currentColor"
      className={`${className} shrink-0 motion-safe:transition-transform motion-safe:group-hover:-rotate-12`}
    >
      {ICONS[name]}
    </svg>
  );
}
