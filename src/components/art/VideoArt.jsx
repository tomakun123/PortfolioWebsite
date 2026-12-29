import Scene, { Box, Panel, Plane, Shadow, Wall } from "./Iso";

const CLIPS = [
  { y: 88, color: "#ff8f6b", parts: [[16, 52], [72, 34], [110, 74]] },
  { y: 108, color: "#5fd394", parts: [[16, 86], [106, 60]] },
  { y: 128, color: "#ffd45c", parts: [[16, 30], [50, 64], [118, 66]] },
];

// Finished videos leaving the machine, front one last so it overlaps the rest
const VIDEOS = [
  { x: 146, color: "#8ea6ee" },
  { x: 194, color: "#ffd45c" },
  { x: 242, color: "#5fd394" },
];

// Editing timeline, a finished phone video, and the machine that renders them
export default function VideoArt() {
  return (
    <Scene
      label="Automated video pipeline: an editing timeline, a phone playing a video, and a machine sending finished videos down a belt, 17 seconds each"
      background="#ff9b80"
      floor="#ffe9e2"
    >
      <Wall color="#4a5a95">
        <rect x="7" y="7" width="192" height="144" fill="#13224f" />
        <rect x="58" y="16" width="90" height="58" fill="#2a50b8" />
        <path d="M94 32v26l22-13z" fill="#fff" />
        {CLIPS.map((track) =>
          track.parts.map(([x, width]) => <rect key={`${track.y}-${x}`} x={x} y={track.y} width={width} height="14" fill={track.color} />),
        )}
        <path d="M100 80v66" stroke="#fff" strokeWidth="3" />
      </Wall>

      <Panel size={[88, 156]} color="#23262f">
        <rect x="6" y="8" width="76" height="140" fill="#1b3a8f" />
        <path d="M34 56v36l30-18z" fill="#fff" />
        <path d="M14 118h50M14 130h36" stroke="#fff" strokeWidth="5" />
      </Panel>

      <g>
        <Shadow at={[60, 196]} size={[232, 62]} reach={8} />
        <Box at={[60, 196]} size={[232, 62, 14]} color="#4a4e5a" />
        <Plane on="top" at={[60, 196, 14]}>
          <path d="M92 6v50M116 6v50M140 6v50M164 6v50M188 6v50M212 6v50" stroke="#6b7080" strokeWidth="4" />
        </Plane>
      </g>

      <g>
        <Box at={[56, 190, 14]} size={[74, 74, 66]} color="#ffffff" left="#f2f4f8" />
        <Plane on="left" at={[56, 264, 80]}>
          <text x="37" y="31" fontSize="22" fontWeight="600" textAnchor="middle" fill="#14171f">
            17 s
          </text>
          <text x="37" y="50" fontSize="14" textAnchor="middle" fill="#14171f">
            a video
          </text>
        </Plane>
        <Plane on="right" at={[130, 254, 62]}>
          <rect width="54" height="48" fill="#23262f" />
        </Plane>
        <Plane on="top" at={[56, 190, 80]}>
          <circle cx="37" cy="37" r="21" fill="none" stroke="#14171f" strokeWidth="6" />
          <path d="M37 24v14l10 6" fill="none" stroke="#14171f" strokeWidth="5" />
        </Plane>
      </g>

      {VIDEOS.map((v) => (
        <g key={v.x}>
          <Box at={[v.x, 222, 14]} size={[32, 6, 54]} color="#23262f" />
          <Plane on="left" at={[v.x, 228, 68]}>
            <rect x="3" y="3" width="26" height="48" fill={v.color} />
            <path d="M11 19v16l12-8z" fill="#14171f" />
          </Plane>
        </g>
      ))}
    </Scene>
  );
}
