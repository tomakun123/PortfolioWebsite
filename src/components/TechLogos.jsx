import { iconFor } from "../data/techIcons";

// One logo. `white` draws it in one color, for dark backgrounds.
export function TechLogo({ name, white = false, size = "size-9 sm:size-10" }) {
  const icon = iconFor(name);

  if (icon?.src) return <img src={icon.src} alt="" className={`${size} shrink-0 object-contain`} />;

  if (icon) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={`${size} shrink-0`} fill={white ? "#fff" : `#${icon.hex}`}>
        <path d={icon.path} />
      </svg>
    );
  }

  // No logo in src/data/techIcons.js yet: show the first letter
  return (
    <span aria-hidden="true" className={`${size} flex shrink-0 items-center justify-center bg-coal font-semibold text-white`}>
      {name[0]}
    </span>
  );
}

// A row of large logos with names, so the tools can be seen without reading
export default function TechLogos({ names, white = false }) {
  return (
    <ul aria-label="Tools used" className="flex flex-wrap gap-x-6 gap-y-4 lg:gap-x-4 xl:gap-x-6">
      {names.map((name) => (
        <li key={name} className="flex flex-col items-center gap-2 text-sm font-semibold">
          <TechLogo name={name} white={white} />
          {name}
        </li>
      ))}
    </ul>
  );
}
