import Scene, { Box, Panel, Plane, Shadow, Wall } from "./Iso";

const FLIGHTS = [
  { y: 48, color: "#ff8f6b", stop: 82 },
  { y: 82, color: "#1b3a8f", stop: 70 },
  { y: 116, color: "#5fd394", stop: 96 },
];

// Search results, a boarding pass and a plane on the runway
export default function AirTicketArt() {
  return (
    <Scene
      label="Air ticket reservation: a list of flights to choose from, a boarding pass and a plane on a runway"
      background="#8fd3e8"
      floor="#e2f5fa"
    >
      <Wall color="#2a50b8">
        <rect x="7" y="7" width="192" height="144" fill="#fff" />
        <rect x="7" y="7" width="192" height="30" fill="#13224f" />
        <text x="18" y="28" fontSize="16" fontWeight="600" fill="#fff">
          Choose a flight
        </text>
        {FLIGHTS.map((f) => (
          <g key={f.y}>
            <rect x="18" y={f.y} width="20" height="20" fill={f.color} />
            <path d={`M50 ${f.y + 10}h78`} stroke="#b9c2d4" strokeWidth="4" />
            <circle cx="50" cy={f.y + 10} r="5" fill="#14171f" />
            <circle cx="128" cy={f.y + 10} r="5" fill="#14171f" />
            <circle cx={f.stop} cy={f.y + 10} r="4" fill="#ff8f6b" />
            <rect x="146" y={f.y} width="42" height="20" fill={f.y === 82 ? "#5fd394" : "#e3e8f4"} />
          </g>
        ))}
      </Wall>

      <Panel size={[132, 116]} color="#ff8f6b">
        <rect x="5" y="5" width="122" height="106" fill="#fff" />
        <rect x="5" y="5" width="122" height="26" fill="#ff8f6b" />
        <text x="15" y="24" fontSize="15" fontWeight="600" fill="#14171f">
          Boarding pass
        </text>
        <path d="M16 46h44M16 60h30M76 46h34" stroke="#14171f" strokeWidth="6" />
        <path d="M5 76h122" stroke="#c4c8d0" strokeWidth="3" strokeDasharray="6 5" />
        <path d="M18 86v16M26 86v16M31 86v16M41 86v16M47 86v16M58 86v16M64 86v16M74 86v16M82 86v16M88 86v16M99 86v16M108 86v16" stroke="#14171f" strokeWidth="4" />
      </Panel>

      <g>
        <Box at={[52, 152]} size={[240, 126, 3]} color="#5b6070" />
        <Plane on="top" at={[52, 152, 3]}>
          <path d="M10 63h220" stroke="#fff" strokeWidth="6" strokeDasharray="24 16" />
          <path d="M8 8h224M8 118h224" stroke="#ffd45c" strokeWidth="4" />
        </Plane>
      </g>

      <g>
        <Shadow at={[84, 204, 3]} size={[160, 22]} reach={14} />
        {/* Far wing, tail, body, near wing */}
        <Box at={[150, 150, 26]} size={[34, 56, 5]} color="#c3cdef" />
        <Box at={[84, 184, 38]} size={[20, 60, 4]} color="#c3cdef" />
        <Box at={[84, 211, 40]} size={[24, 7, 40]} color="#1b3a8f" />
        <Box at={[84, 204, 18]} size={[160, 22, 24]} color="#ffffff" left="#f2f5fb" right="#c9d2e6" />
        <Plane on="left" at={[84, 226, 42]}>
          <path d="M20 9h112" stroke="#1b3a8f" strokeWidth="6" strokeDasharray="6 6" />
          <path d="M0 18h160" stroke="#ff8f6b" strokeWidth="4" />
        </Plane>
        <Plane on="right" at={[244, 226, 42]}>
          <rect x="3" y="4" width="16" height="8" fill="#13224f" />
        </Plane>
        <Box at={[150, 224, 24]} size={[34, 52, 5]} color="#dfe5f8" />
      </g>
    </Scene>
  );
}
