import ArtFrame from "./ArtFrame";

// One personal letter in front of a wall of identical envelopes
const ENVELOPES = Array.from({ length: 40 }, (_, i) => ({
  x: 16 + (i % 8) * 78,
  y: 18 + Math.floor(i / 8) * 68,
}));

export default function AncadArt() {
  return (
    <ArtFrame label="A personal letter standing out from rows of identical envelopes" background="#5fd394">
      {ENVELOPES.map(({ x, y }) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="62" height="48" fill="#8fe3b4" />
          <path d={`M${x} ${y}l31 26l31 -26`} fill="none" stroke="#2f9e66" strokeWidth="2" />
        </g>
      ))}
      <path d="M190 190L330 90L470 190V320H190Z" fill="#0f3d27" />
      <rect x="214" y="70" width="232" height="190" fill="#fff" />
      <text x="234" y="110" fontSize="24" fontWeight="600" fill="#14171f">
        Hi Maya,
      </text>
      <path d="M234 134h190M234 154h170M234 174h184M234 194h110" stroke="#b9c2bd" strokeWidth="6" />
      <path d="M190 190L330 270L470 190V320H190Z" fill="#1c5c3d" />
    </ArtFrame>
  );
}
