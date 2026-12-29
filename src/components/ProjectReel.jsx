import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LinkIcon from "./LinkIcon";
import ProjectCarousel from "./ProjectCarousel";
import { PROJECT_ART } from "./art/projectArt";
import { PROJECTS } from "../data/projects";

const SECONDS_EACH = 3.2;

// Plays through every project like a short trailer. The whole panel links to
// the Projects page, and hovering it slides out a row of cards to pick from.
// Starts paused when the visitor prefers reduced motion.
export default function ProjectReel() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const [held, setHeld] = useState(false); // waits while someone is choosing a card

  useEffect(() => {
    if (!playing || held) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % PROJECTS.length), SECONDS_EACH * 1000);
    return () => clearInterval(timer);
  }, [playing, held]);

  const project = PROJECTS[index];
  const { Art, background } = PROJECT_ART[project.id];

  return (
    <div className="card-reveal isolate">
      <div className="relative z-10">
        <Link
          to="/projects"
          className="group grid overflow-hidden text-coal transition-colors duration-500 focus-visible:outline-white md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_500px]"
          style={{ backgroundColor: background }}
        >
          <span className="flex flex-col justify-between gap-x-8 gap-y-6 p-6 sm:p-9 lg:p-11">
            {/* What is playing. Hidden from screen readers, since it keeps changing.
                The minimum height fits the longest one, so the page never jumps. */}
            <span aria-hidden="true" className="min-h-56 min-[22.5rem]:min-h-48 sm:min-h-44 md:min-h-68 lg:min-h-60">
              <span className="flex max-w-60 gap-1.5">
                {PROJECTS.map((p, i) => (
                  <span key={p.id} className={`h-1.5 flex-1 ${i === index ? "bg-coal" : "bg-coal/25"}`} />
                ))}
              </span>
              <span className="mt-5 block text-[1.75rem] font-[650] leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1] lg:text-5xl lg:leading-[1.1]">
                {project.name}
              </span>
              <span className="mt-4 block max-w-md leading-snug sm:text-lg sm:leading-snug">
                {project.summary}
              </span>
            </span>

            <span className="inline-flex items-center gap-3 self-start bg-cobalt px-6 py-4 text-lg font-semibold text-white group-hover:bg-navy sm:text-xl">
              View all {PROJECTS.length} projects
              <LinkIcon name="next" className="size-[1em]" />
            </span>
          </span>

          {/* The key restarts the drop-in animation for each project */}
          <span key={project.id} aria-hidden="true" className="scene-in block">
            <Art />
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause project preview" : "Play project preview"}
          className="absolute bottom-4 right-4 grid size-11 place-items-center bg-white/80 text-coal hover:bg-white focus-visible:outline-coal"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="currentColor">
            <path d={playing ? "M5 3h5v18H5zM14 3h5v18h-5z" : "M6 3v18l15-9z"} />
          </svg>
        </button>
      </div>

      <div
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <ProjectCarousel index={index} held={held} onPick={setIndex} />
      </div>
    </div>
  );
}
