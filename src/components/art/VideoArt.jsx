import ArtFrame from "./ArtFrame";
import { seededRandom } from "../../utils/seededRandom";

const COLORS = ["#ffb9a6", "#e9492a", "#fff", "#7d1f0e"];

// 700 tiny frames, one path per color to keep the page light
const random = seededRandom(9);
const FRAMES = COLORS.map(() => "");
for (let i = 0; i < 700; i++) {
  const x = (12 + (i % 35) * 17.7).toFixed(1);
  const y = (10 + Math.floor(i / 35) * 17.1).toFixed(1);
  FRAMES[Math.floor(random() * COLORS.length)] += `M${x} ${y}h9v14h-9z`;
}

export default function VideoArt() {
  return (
    <ArtFrame label="A phone-shaped video in front of a wall of hundreds of small frames" background="#ff6b4a">
      {FRAMES.map((d, i) => (
        <path key={COLORS[i]} d={d} fill={COLORS[i]} />
      ))}
      <rect x="250" y="60" width="140" height="240" fill="#14171f" />
      <path d="M300 150v60l50 -30z" fill="#fff" />
    </ArtFrame>
  );
}
