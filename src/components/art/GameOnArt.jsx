import Scene, { Box, Plane, Shadow } from "./Iso";

// Voice waveform: white for what the agent has said, blue for what comes next
const BARS = Array.from({ length: 21 }, (_, i) => ({
  x: 20 + i * 8,
  height: 8 + 44 * Math.abs(Math.sin(i / 1.9) * Math.sin(i / 6 + 0.6)),
}));

const DAYS = Array.from({ length: 15 }, (_, i) => ({
  x: 13 + (i % 5) * 22,
  y: 44 + Math.floor(i / 5) * 24,
  booked: i === 8,
}));

const CELLS = Array.from({ length: 12 }, (_, i) => ({
  x: 8 + (i % 3) * 27,
  y: 8 + Math.floor(i / 3) * 18,
}));

// The AI agent on a call, the demo it books, a sports facility and the
// contact list it calls from
export default function GameOnArt() {
  return (
    <Scene
      label="GameOn Scheduler in one scene: an AI agent on a phone call, a calendar with a demo booked, a sports court and a cleaned contact spreadsheet"
      background="#97a7db"
      floor="#dfe5f8"
    >
      {/* Outbound call */}
      <Shadow at={[24, 40]} size={[12, 206]} />
      <Box at={[24, 40]} size={[12, 206, 158]} color="#4a5a95" />
      <Plane on="right" at={[36, 246, 158]}>
        <rect x="7" y="7" width="192" height="144" fill="#13224f" />
        <circle cx="32" cy="32" r="14" fill="#5fd394" />
        <path d="M26 27c0 7 5 12 12 12l2-5-5-2-2 2c-2-1-3-2-4-4l2-2-2-4z" fill="#13224f" />
        <text x="54" y="38" fontSize="17" fontWeight="600" fill="#fff">
          AI agent calling
        </text>
        {BARS.map((b, i) => (
          <rect key={b.x} x={b.x} y={84 - b.height / 2} width="5" height={b.height} fill={i < 13 ? "#fff" : "#6f82c4"} />
        ))}
        <path d="M20 131h166" stroke="#4a5a95" strokeWidth="5" />
        <path d="M20 131h104" stroke="#5fd394" strokeWidth="5" />
      </Plane>

      {/* Booked demo */}
      <Shadow at={[92, 24]} size={[130, 14]} />
      <Box at={[92, 24]} size={[130, 14, 136]} color="#ffffff" left="#ffffff" />
      <Plane on="left" at={[92, 38, 136]}>
        <rect width="130" height="34" fill="#ff6b4a" />
        <text x="13" y="23" fontSize="16" fontWeight="600" fill="#fff">
          Demo booked
        </text>
        {DAYS.map((d) => (
          <rect key={`${d.x}-${d.y}`} x={d.x} y={d.y} width="17" height="18" fill={d.booked ? "#1c8a57" : "#dfe5f8"} />
        ))}
        <path d="M83 77l4 5 8-10" fill="none" stroke="#fff" strokeWidth="3" />
        <path d="M13 124h72" stroke="#c3cdef" strokeWidth="5" />
      </Plane>

      {/* The call leads to the booking */}
      <Plane on="top" at={[0, 0]}>
        <path d="M54 140H158V56" fill="none" stroke="#2a50b8" strokeWidth="5" strokeDasharray="10 8" />
      </Plane>

      {/* Sports facility */}
      <Shadow at={[52, 162]} size={[134, 112]} reach={6} />
      <Box at={[52, 162]} size={[134, 112, 6]} color="#1c8a57" />
      <Plane on="top" at={[52, 162, 6]}>
        <rect x="10" y="10" width="114" height="92" fill="#2a50b8" />
        <g fill="none" stroke="#fff" strokeWidth="3">
          <rect x="10" y="10" width="114" height="92" />
          <path d="M10 24h114M10 88h114M38 24v64M96 24v64M38 56h58" />
        </g>
      </Plane>
      {/* Net across the court */}
      <Plane on="right" at={[119, 268, 32]}>
        <rect width="100" height="26" fill="#fff" opacity="0.45" />
        <path
          d="M12 0v26M25 0v26M38 0v26M50 0v26M62 0v26M75 0v26M88 0v26M0 9h100M0 18h100"
          stroke="#fff"
          strokeWidth="1.5"
        />
        <path d="M0 0h100" stroke="#fff" strokeWidth="5" />
        <path d="M0-2v28M100-2v28" stroke="#14171f" strokeWidth="4" />
      </Plane>

      {/* Cleaned contact list */}
      <Shadow at={[210, 92]} size={[84, 84]} />
      <Box at={[210, 92]} size={[84, 84, 34]} color="#ffffff" left="#21a366" right="#185c37" />
      <Plane on="top" at={[210, 92, 34]}>
        {CELLS.map((c, i) => (
          <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width="22" height="13" fill={i < 3 ? "#21a366" : "#d3f0e0"} />
        ))}
      </Plane>
      <Plane on="left" at={[210, 176, 34]}>
        <text x="42" y="23" fontSize="17" fontWeight="600" textAnchor="middle" fill="#fff">
          ~5 min
        </text>
      </Plane>

      {/* What the agent says */}
      <Shadow at={[200, 268]} size={[92, 10]} reach={6} />
      <Box at={[200, 268, 14]} size={[96, 10, 44]} color="#ffffff" left="#ffffff" />
      <Plane on="left" at={[200, 278, 58]}>
        <path d="M14 43v20l18-20z" fill="#fff" />
        <text x="48" y="19" fontSize="15" fontWeight="600" textAnchor="middle" fill="#14171f">
          Thursday
        </text>
        <text x="48" y="36" fontSize="15" fontWeight="600" textAnchor="middle" fill="#14171f">
          at 3?
        </text>
      </Plane>
    </Scene>
  );
}
