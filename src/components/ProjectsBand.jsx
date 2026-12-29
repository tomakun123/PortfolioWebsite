import { Link } from "react-router-dom";
import ProjectReel from "./ProjectReel";
import { PROJECTS } from "../data/projects";

// Sneak peek of the Projects page: the moving preview, then the main projects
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

        <div className="mt-8">
          <ProjectReel />
        </div>

        <ul className="mt-10 grid gap-x-9 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.filter((p) => p.homeResult).map((p) => (
            <li key={p.id}>
              <h3 className="text-xl font-semibold leading-snug">
                <Link to={`/projects#${p.id}`} className="underline decoration-2 underline-offset-4 hover:text-leaf">
                  {p.name}
                </Link>
              </h3>
              <p className="mt-2 text-muted-light sm:text-lg sm:leading-normal">{p.homeResult}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
