import Scene, { Box, Plane, Shadow } from "./Iso";

const PEOPLE = ["#ff8f6b", "#ffd45c", "#5fd394"];
const LIGHTS = ["#5fd394", "#ffe08a", "#5fd394"];
// 12 review findings; the first 5 were high-severity
const FINDINGS = Array.from({ length: 12 }, (_, i) => ({
  x: 14 + (i % 3) * 27,
  y: 34 + Math.floor(i / 3) * 24,
  high: i < 5,
}));

// Matching employees to Slack accounts, the service that sends reminders, the
// Slack message it delivers and the reviewed test list
export default function EqualExpertsArt() {
  return (
    <Scene
      label="Equal Experts in one scene: employees matched to Slack accounts with one unclear match rejected, a cloud service, the Slack reminder it sends and a list of 12 resolved review findings"
      background="#bfe3ff"
      floor="#ecf7ff"
    >
      {/* Employee to Slack account matching */}
      <Shadow at={[24, 40]} size={[12, 206]} />
      <Box at={[24, 40]} size={[12, 206, 158]} color="#2a50b8" />
      <Plane on="right" at={[36, 246, 158]}>
        <rect x="7" y="7" width="192" height="144" fill="#13224f" />
        <text x="18" y="29" fontSize="16" fontWeight="600" fill="#fff">
          Match accounts
        </text>
        {PEOPLE.map((color, i) => {
          const y = 54 + i * 35;
          const matched = i !== 1;
          return (
            <g key={color}>
              <path
                d={`M44 ${y}H160`}
                stroke={matched ? "#5fd394" : "#ff8f6b"}
                strokeWidth="4"
                strokeDasharray={matched ? undefined : "8 7"}
              />
              <circle cx="32" cy={y} r="13" fill={color} />
              <circle cx="32" cy={y - 3} r="5" fill="#13224f" />
              <path d={`M23 ${y + 9}a9 8 0 0 1 18 0z`} fill="#13224f" />
              <rect x="158" y={y - 13} width="26" height="26" fill="#fff" />
              <path
                d={`M167 ${y - 8}v16M175 ${y - 8}v16M163 ${y - 4}h16M163 ${y + 4}h16`}
                stroke="#4a154b"
                strokeWidth="3"
              />
              <circle cx="101" cy={y} r="11" fill={matched ? "#5fd394" : "#ff8f6b"} />
              <path
                d={matched ? `M95 ${y}l4 4 8-8` : `M97 ${y - 4}l8 8M105 ${y - 4}l-8 8`}
                fill="none"
                stroke="#13224f"
                strokeWidth="3"
              />
            </g>
          );
        })}
      </Plane>

      {/* Slack reminder */}
      <Shadow at={[88, 24]} size={[142, 10]} />
      <Box at={[88, 24]} size={[142, 10, 142]} color="#6b2c6d" />
      <Plane on="left" at={[88, 34, 142]}>
        <rect x="5" y="5" width="132" height="132" fill="#fff" />
        <rect x="5" y="5" width="24" height="132" fill="#4a154b" />
        <path d="M11 20h12M11 32h12M11 44h12" stroke="#b58ab6" strokeWidth="5" />
        <rect x="37" y="16" width="20" height="20" fill="#2a50b8" />
        <path d="M47 20v7l5 3" fill="none" stroke="#fff" strokeWidth="3" />
        <text x="63" y="31" fontSize="14" fontWeight="600" fill="#14171f">
          Reminder
        </text>
        <text x="37" y="57" fontSize="14" fill="#14171f">
          Timesheet due
        </text>
        <rect x="37" y="68" width="64" height="24" fill="#1c8a57" />
        <text x="69" y="85" fontSize="14" fontWeight="600" textAnchor="middle" fill="#fff">
          Open
        </text>
        <path d="M37 108h84M37 120h58" stroke="#c9d3da" strokeWidth="5" />
      </Plane>

      {/* Serverless service, with the message on its way to Slack */}
      <Plane on="top" at={[0, 0]}>
        <path d="M160 236H178V56" fill="none" stroke="#2a50b8" strokeWidth="5" strokeDasharray="10 8" />
      </Plane>
      <Shadow at={[70, 206]} size={[92, 80]} reach={10} />
      {LIGHTS.map((_, i) => (
        <g key={i}>
          <Box at={[70, 206, i * 27]} size={[92, 80, 22]} color="#6ea0f5" left="#4285f4" right="#2f66c7" />
          <Plane on="left" at={[70, 286, i * 27 + 22]}>
            {LIGHTS.map((color, j) => (
              <circle key={j} cx={14 + j * 13} cy="11" r="4" fill={LIGHTS[(i + j) % 3]} />
            ))}
            <path d="M58 11h24" stroke="#cfe0ff" strokeWidth="4" />
          </Plane>
          {i < 2 && <Box at={[76, 212, i * 27 + 22]} size={[80, 68, 5]} color="#13224f" />}
        </g>
      ))}
      <Plane on="top" at={[70, 206, 76]}>
        <path d="M34 22L16 40l18 18M58 22l18 18-18 18" fill="none" stroke="#fff" strokeWidth="7" />
      </Plane>

      {/* Reviewed test list */}
      <Shadow at={[196, 120]} size={[94, 140]} reach={8} />
      <Box at={[196, 120]} size={[94, 140, 8]} color="#c98f5e" />
      <Box at={[202, 128, 8]} size={[82, 126, 2]} color="#ffffff" />
      <Plane on="top" at={[196, 120, 10]}>
        <rect x="30" y="2" width="34" height="13" fill="#5b6070" />
        {FINDINGS.map((f) => (
          <g key={`${f.x}-${f.y}`} transform={`translate(${f.x} ${f.y})`}>
            <rect width="18" height="18" fill={f.high ? "#ff8f6b" : "#bfe3ff"} />
            <path d="M4 9l4 4 7-8" fill="none" stroke="#13224f" strokeWidth="3" />
          </g>
        ))}
      </Plane>
    </Scene>
  );
}
