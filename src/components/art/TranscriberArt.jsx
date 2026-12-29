import Scene, { Box, Panel, Plane, Shadow, Wall } from "./Iso";

const LETTERS = [
  { x: 186, letter: "A", color: "#ffd45c" },
  { x: 224, letter: "B", color: "#8ea6ee" },
  { x: 262, letter: "C", color: "#ff8f6b" },
];

// A scanned page with its words found, the clean text and the scanner between
export default function TranscriberArt() {
  return (
    <Scene
      label="Text transcriber: a scanned page with each word boxed, the corrected text beside it, a scanner and letter blocks"
      background="#a8d8a0"
      floor="#eaf6e7"
    >
      <Wall color="#1c5c3d">
        <rect x="7" y="7" width="192" height="144" fill="#fbf6e6" />
        <path d="M20 34q8-12 16 0t16 0M66 34q8-12 16 0t16 0 16 0M128 34q8-12 16 0t16 0" fill="none" stroke="#14171f" strokeWidth="4" />
        <path d="M20 72q8-12 16 0t16 0 16 0M86 72q8-12 16 0t16 0M136 72q8-12 16 0t16 0 16 0" fill="none" stroke="#14171f" strokeWidth="4" />
        <path d="M20 110q8-12 16 0t16 0M66 110q8-12 16 0t16 0 16 0" fill="none" stroke="#14171f" strokeWidth="4" />
        <g fill="none" stroke="#1c8a57" strokeWidth="3">
          <path d="M14 20h44v24H14zM60 20h60v24H60zM122 20h44v24h-44z" />
          <path d="M14 58h60v24H14zM80 58h44v24H80zM130 58h60v24h-60z" />
          <path d="M14 96h44v24H14z" />
        </g>
        <path d="M60 96h60v24H60z" fill="#5fd394" fillOpacity="0.4" stroke="#1c8a57" strokeWidth="3" />
      </Wall>

      <Panel size={[120, 138]} color="#e8edf0">
        <rect x="5" y="5" width="110" height="128" fill="#fff" />
        <text x="15" y="29" fontSize="17" fontWeight="600" fill="#14171f">
          Clean text
        </text>
        <path d="M15 46h38M61 46h38M15 62h54M77 62h26M15 78h30M53 78h48" stroke="#14171f" strokeWidth="6" />
        <path d="M15 94h46" stroke="#e2582f" strokeWidth="6" />
        <path d="M11 94h54" stroke="#14171f" strokeWidth="2" />
        <path d="M71 94h32M15 114h70" stroke="#1c8a57" strokeWidth="6" />
      </Panel>

      <g>
        {/* Scanner with a page going in */}
        <Shadow at={[56, 176]} size={[120, 92]} reach={14} />
        <Box at={[56, 176]} size={[120, 92, 34]} color="#ffffff" left="#f2f5f3" />
        <Plane on="top" at={[56, 176, 34]}>
          <rect x="10" y="10" width="100" height="72" fill="#13224f" />
          <rect x="22" y="18" width="70" height="56" fill="#fbf6e6" />
          <path d="M30 30h52M30 42h40M30 54h48" stroke="#14171f" strokeWidth="4" />
          <path d="M60 10v72" stroke="#5fd394" strokeWidth="6" />
        </Plane>
        <Plane on="left" at={[56, 268, 34]}>
          <rect x="12" y="12" width="66" height="7" fill="#23262f" />
          <circle cx="100" cy="16" r="6" fill="#5fd394" />
        </Plane>
      </g>

      {LETTERS.map((l) => (
        <g key={l.letter}>
          <Shadow at={[l.x, 176]} size={[32, 32]} reach={6} />
          <Box at={[l.x, 176]} size={[32, 32, 32]} color={l.color} />
          <Plane on="left" at={[l.x, 208, 32]}>
            <text x="16" y="24" fontSize="23" fontWeight="700" textAnchor="middle" fill="#14171f">
              {l.letter}
            </text>
          </Plane>
        </g>
      ))}
    </Scene>
  );
}
