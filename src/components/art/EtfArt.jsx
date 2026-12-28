import ArtFrame from "./ArtFrame";
import { seededRandom } from "../../utils/seededRandom";

const boundary = (x) => 180 + 70 * Math.sin(x / 95);

// Made-up points: mostly on the right side of the line, with some misses
const random = seededRandom(5);
const POINTS = Array.from({ length: 46 }, () => {
  const x = 30 + random() * 580;
  const y = 25 + random() * 310;
  const missed = random() < 0.17;
  return { x, y, up: y < boundary(x) !== missed };
});

const UP_REGION = `M0 0H640${Array.from({ length: 81 }, (_, i) => {
  const x = 640 - i * 8;
  return `L${x} ${boundary(x).toFixed(1)}`;
}).join("")}Z`;

export default function EtfArt() {
  return (
    <ArtFrame label="Up and down days scattered on either side of a curved decision line" background="#ff9d4d">
      <path d={UP_REGION} fill="#ffd45c" />
      {POINTS.map((p) => (
        <path
          key={p.x}
          transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}
          d={p.up ? "M0 -11L11 9H-11Z" : "M0 11L11 -9H-11Z"}
          fill={p.up ? "#14171f" : "#fff"}
          stroke="#14171f"
          strokeWidth="2"
        />
      ))}
    </ArtFrame>
  );
}
