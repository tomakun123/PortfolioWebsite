import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import LinkIcon from "./LinkIcon";
import { PROJECT_ART } from "./art/projectArt";
import { PROJECTS } from "../data/projects";

// Row of small project cards tucked under the home page preview. They peek out
// and slide down when the preview is hovered or focused (see .card-drawer in
// src/index.css). Pointing at a card shows that project in the preview, and
// clicking it opens the project.
export default function ProjectCarousel({ index, held, onPick }) {
  const list = useRef(null);
  const [edge, setEdge] = useState("start"); // "start", "end" or null in between

  // While the preview plays by itself, keep the current card in sight
  useEffect(() => {
    if (held) return;
    const card = list.current.children[index];
    list.current.scrollTo({ left: card.offsetLeft - (list.current.clientWidth - card.offsetWidth) / 2 });
  }, [index, held]);

  const updateEdge = () => {
    const { scrollLeft, scrollWidth, clientWidth } = list.current;
    if (scrollLeft < 8) setEdge("start");
    else if (scrollLeft > scrollWidth - clientWidth - 8) setEdge("end");
    else setEdge(null);
  };

  // Mouse only: the keyboard and touch screens can already reach every card
  const arrow = (direction, side) => (
    <button
      type="button"
      tabIndex={-1}
      aria-hidden="true"
      onClick={() => list.current.scrollBy({ left: direction * list.current.clientWidth * 0.7 })}
      className={`card-arrow absolute inset-y-1.5 ${side} grid w-11 cursor-pointer place-items-center bg-white text-coal hover:bg-leaf pointer-coarse:hidden`}
    >
      <LinkIcon name="next" className={`size-5 ${direction < 0 ? "-scale-x-100" : ""}`} />
    </button>
  );

  return (
    <div className="card-drawer relative">
      <ul
        ref={list}
        onScroll={updateEdge}
        aria-label="Go to a project"
        className="relative flex gap-3 overflow-x-auto p-1.5 [scrollbar-width:none] motion-safe:scroll-smooth"
      >
        {PROJECTS.map((p, i) => {
          const { Art, background } = PROJECT_ART[p.id];
          return (
            <li key={p.id} className="shrink-0">
              <Link
                to={`/projects#${p.id}`}
                aria-label={p.name}
                onPointerEnter={(e) => e.pointerType === "mouse" && onPick(i)}
                onFocus={() => onPick(i)}
                className={`relative block h-26 w-36 overflow-hidden outline-offset-2! ${i === index ? "outline-2 outline-white" : ""}`}
                style={{ backgroundColor: background }}
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-1/2 block -translate-y-1/2">
                  <Art />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      {edge !== "start" && arrow(-1, "left-0")}
      {edge !== "end" && arrow(1, "right-0")}
    </div>
  );
}
