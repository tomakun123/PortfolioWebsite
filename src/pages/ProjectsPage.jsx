import DemoVideo from "../components/DemoVideo";
import LinkIcon from "../components/LinkIcon";
import TechLogos from "../components/TechLogos";
import { PROJECT_ART } from "../components/art/projectArt";
import { PROJECTS } from "../data/projects";
import { usePageTitle } from "../hooks/usePageTitle";
import { renderEmphasis } from "../utils/renderEmphasis";

const FEATURED = PROJECTS.filter((p) => p.featured);
const HACKATHONS = PROJECTS.filter((p) => p.hackathon);
const MORE = PROJECTS.filter((p) => !p.featured && !p.hackathon);

function ProjectLinks({ p }) {
  return (p.links ?? []).map((l) => (
    <a
      key={l.href}
      href={l.href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-2 py-2 font-semibold text-cobalt underline decoration-2 underline-offset-4 hover:text-navy"
    >
      <LinkIcon name={l.icon} />
      {l.label}
      <span className="sr-only"> for {p.name}</span>
    </a>
  ));
}

function FeaturedProject({ p }) {
  const { Art } = PROJECT_ART[p.id];

  return (
    <article id={p.id} tabIndex={-1} className="grid scroll-mt-8 items-start gap-x-14 gap-y-6 outline-none lg:grid-cols-[500px_1fr]">
      <div className="max-w-xl lg:max-w-none">
        <Art />
        {p.artNote && <p className="mt-2.5 text-muted">{p.artNote}</p>}
      </div>

      <div>
        <p className="text-muted sm:text-lg">{p.date}</p>
        <h2 className="mt-1 text-3xl font-[650] leading-tight tracking-tight sm:text-4xl sm:leading-tight">{p.name}</h2>
        <p className="mt-3 text-lg leading-snug sm:text-xl sm:leading-snug">{p.summary}</p>
        <div className="my-6">
          <TechLogos names={p.stack} />
        </div>
        <ul className="list-disc space-y-2 pl-5 sm:text-lg sm:leading-normal">
          {p.points.map((point) => (
            <li key={point}>{renderEmphasis(point, "font-semibold")}</li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2 sm:text-lg">
          {p.demo && <DemoVideo {...p.demo} />}
          <ProjectLinks p={p} />
        </div>
      </div>
    </article>
  );
}

function SmallProject({ p }) {
  const { Art } = PROJECT_ART[p.id];

  return (
    <li id={p.id} tabIndex={-1} className="flex scroll-mt-8 flex-col outline-none">
      <Art />
      <h3 className="mt-5 text-2xl font-[650] leading-tight tracking-tight">{p.name}</h3>
      <p className="mt-1 text-muted">{p.date}</p>
      <p className="mt-2 sm:text-lg sm:leading-normal">{p.summary}</p>
      <div className="mt-5">
        <TechLogos names={p.stack} />
      </div>
      <p className="mt-3">
        <ProjectLinks p={p} />
      </p>
    </li>
  );
}

function ProjectGrid({ title, projects }) {
  return (
    <>
      <h2 className="mt-20 text-4xl font-[650] tracking-tight sm:mt-24 sm:text-[2.875rem]">{title}</h2>
      <ul className="mt-9 grid gap-x-9 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <SmallProject key={p.id} p={p} />
        ))}
      </ul>
    </>
  );
}

export default function ProjectsPage() {
  usePageTitle("Projects");

  return (
    <div className="mx-auto max-w-[1248px] px-6 pb-20 pt-6 md:pt-10">
      <h1 className="text-[clamp(2.5rem,6vw,4.625rem)] font-[650] leading-none tracking-[-0.035em]">Projects</h1>
      <p className="mt-5 max-w-[52rem] text-balance text-2xl leading-tight tracking-tight sm:text-[1.75rem]">
        Applied machine learning, quantum computing and web apps.
      </p>

      <div className="mt-12 space-y-16 sm:mt-14 sm:space-y-20">
        {FEATURED.map((p) => (
          <FeaturedProject key={p.id} p={p} />
        ))}
      </div>

      <ProjectGrid title="More projects" projects={MORE} />
      <ProjectGrid title="Hackathons" projects={HACKATHONS} />
    </div>
  );
}
