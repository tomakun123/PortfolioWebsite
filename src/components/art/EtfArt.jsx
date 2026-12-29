import Scene, { Box, Panel, Plane, Shadow, Wall } from "./Iso";

// Made-up daily moves for the chart: height of the bar and whether it rose
const DAYS = [26, 40, 18, 52, 30, 62, 36, 72].map((height, i) => ({ height, x: 20 + i * 22, up: ![2, 4, 6].includes(i) }));

// Price chart, the up-or-down question, and the final test scores
export default function EtfArt() {
  return (
    <Scene
      label="Next-day ETF classifier: a sample price chart, a card asking up or down, and two blocks with the final test scores, 52.9% for the model and 55.3% for always guessing up"
      background="#ffd45c"
      floor="#fff4d1"
    >
      <Wall color="#4a5a95">
        <rect x="7" y="7" width="192" height="144" fill="#13224f" />
        <path d="M16 46h174M16 76h174M16 106h174M16 136h174" stroke="#33457e" strokeWidth="2" />
        {DAYS.map((d) => (
          <rect key={d.x} x={d.x} y={136 - d.height} width="13" height={d.height} fill={d.up ? "#5fd394" : "#ff8f6b"} />
        ))}
        <path d="M20 84L48 72 70 82 92 58 114 68 136 42 158 56 186 26" fill="none" stroke="#fff" strokeWidth="5" />
      </Wall>

      <Panel size={[124, 140]} color="#e8edf0">
        <rect x="5" y="5" width="114" height="130" fill="#fff" />
        <text x="62" y="29" fontSize="17" fontWeight="600" textAnchor="middle" fill="#14171f">
          Tomorrow?
        </text>
        <rect x="14" y="42" width="44" height="80" fill="#d3f0e0" />
        <rect x="66" y="42" width="44" height="80" fill="#ffe0d6" />
        <path d="M36 60l15 20H42v24H30V80H21z" fill="#1c8a57" />
        <path d="M88 104l15-20H94V60H82v24H73z" fill="#e2582f" />
      </Panel>

      <g>
        <Shadow at={[72, 186]} size={[78, 78]} reach={12} />
        <Box at={[72, 186]} size={[78, 78, 53]} color="#5b82e8" left="#1b3a8f" right="#13224f" />
        <Plane on="left" at={[72, 264, 53]}>
          <text x="39" y="25" fontSize="19" fontWeight="600" textAnchor="middle" fill="#fff">
            52.9%
          </text>
          <text x="39" y="43" fontSize="14" textAnchor="middle" fill="#fff">
            model
          </text>
        </Plane>
      </g>

      <g>
        <Shadow at={[190, 170]} size={[78, 78]} />
        <Box at={[190, 170]} size={[78, 78, 55]} color="#5fd394" left="#1c8a57" right="#146842" />
        <Plane on="top" at={[190, 170, 55]}>
          <path d="M39 14l22 27H48v24H30V41H17z" fill="#0f3d27" />
        </Plane>
        <Plane on="left" at={[190, 248, 55]}>
          <text x="39" y="25" fontSize="19" fontWeight="600" textAnchor="middle" fill="#fff">
            55.3%
          </text>
          <text x="39" y="43" fontSize="14" textAnchor="middle" fill="#fff">
            always up
          </text>
        </Plane>
      </g>
    </Scene>
  );
}
