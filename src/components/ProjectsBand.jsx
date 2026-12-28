import QuantumArt from "./art/QuantumArt";
import EtfArt from "./art/EtfArt";
import VideoArt from "./art/VideoArt";
import TechLogos from "./TechLogos";
import { MAIN_PROJECTS, SMALL_PROJECTS } from "../data/projects";

// Matches `id` in MAIN_PROJECTS
const ART = {
  "quantum-svm": QuantumArt,
  "etf-classifier": EtfArt,
  "video-pipeline": VideoArt,
};

const link = "underline decoration-2 underline-offset-4 hover:text-leaf";

function Tile({ p }) {
  const Art = ART[p.id];

  return (
    <li>
      <Art />
      <p className="mt-2 text-sm text-muted-light">{p.artCaption}</p>
      <h3 className="mt-5 text-2xl font-[650] leading-tight">{p.name}</h3>
      <p className="mt-2 sm:text-lg sm:leading-normal">{p.summary}</p>
      <div className="mt-5">
        <TechLogos names={p.stack} white />
      </div>
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noreferrer" className={`mt-4 inline-block py-1 font-semibold ${link}`}>
          View code<span className="sr-only"> for {p.name}</span>
        </a>
      )}
    </li>
  );
}

export default function ProjectsBand() {
  return (
    <section
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-heading"
      className="bg-navy text-white outline-none"
    >
      <div className="mx-auto max-w-[1248px] px-6 py-16 sm:py-20">
        <h2 id="projects-heading" className="text-4xl font-[650] tracking-tight sm:text-[2.875rem]">
          Projects
        </h2>

        <ul className="mt-9 grid gap-x-9 gap-y-12 md:grid-cols-3">
          {MAIN_PROJECTS.map((p) => (
            <Tile key={p.id} p={p} />
          ))}
        </ul>

        <h3 className="sr-only">Smaller projects</h3>
        <ul className="mt-14 grid gap-x-9 md:grid-cols-2">
          {SMALL_PROJECTS.map((p) => (
            <li
              key={p.name}
              className="flex flex-col gap-x-6 border-t border-[#4a5a95] py-3.5 sm:flex-row sm:justify-between"
            >
              <a href={p.repo} target="_blank" rel="noreferrer" className={`font-semibold ${link}`}>
                {p.name}
              </a>
              <span className="text-muted-light sm:text-right">{p.summary}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
