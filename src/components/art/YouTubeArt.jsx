import Scene, { Box, Panel, Plane, Shadow, Wall } from "./Iso";

const REELS = [
  { x: 84, color: "#ffd45c" },
  { x: 146, color: "#5fd394" },
  { x: 208, color: "#8ea6ee" },
];

// One long video, the article written from it and the short reels cut from it
export default function YouTubeArt() {
  return (
    <Scene
      label="YouTube video transformation: one long video, a written article and three short reels cut from it"
      background="#f6a5b4"
      floor="#fdeaee"
    >
      <Wall color="#23262f">
        <rect x="7" y="7" width="192" height="144" fill="#fff" />
        <rect x="7" y="7" width="192" height="104" fill="#13224f" />
        <rect x="74" y="36" width="58" height="42" rx="10" fill="#e5342b" />
        <path d="M95 46v22l20-11z" fill="#fff" />
        <path d="M18 124h170" stroke="#d5d9e2" strokeWidth="7" />
        <path d="M30 124h24M78 124h24M134 124h24" stroke="#e5342b" strokeWidth="7" />
        <path d="M18 140h90" stroke="#14171f" strokeWidth="5" />
      </Wall>

      <Panel size={[116, 146]} color="#e8edf0">
        <rect x="5" y="5" width="106" height="136" fill="#fff" />
        <path d="M16 22h84M16 34h56" stroke="#14171f" strokeWidth="7" />
        <rect x="16" y="46" width="84" height="38" fill="#ffd45c" />
        <path d="M16 78l22-20 16 13 14-10 32 17z" fill="#1b3a8f" />
        <path d="M16 97h84M16 109h76M16 121h80" stroke="#b9c2d4" strokeWidth="5" />
      </Panel>

      <g>
        <Plane on="top" at={[0, 0]}>
          <path d="M54 150H229" fill="none" stroke="#e5342b" strokeWidth="5" strokeDasharray="10 8" />
          <path d="M102 150V206M164 150V206M226 150V206" fill="none" stroke="#e5342b" strokeWidth="5" strokeDasharray="10 8" />
        </Plane>
      </g>

      {REELS.map((r) => (
        <g key={r.x}>
          <Shadow at={[r.x, 220]} size={[44, 10]} reach={14} />
          <Box at={[r.x, 220]} size={[44, 10, 80]} color="#23262f" />
          <Plane on="left" at={[r.x, 230, 80]}>
            <rect x="4" y="4" width="36" height="72" fill={r.color} />
            <path d="M15 24v22l17-11z" fill="#14171f" />
            <path d="M10 58h24M10 67h15" stroke="#14171f" strokeWidth="4" />
          </Plane>
        </g>
      ))}
    </Scene>
  );
}
