import Scene, { Box, Panel, Plane, Shadow, Wall } from "./Iso";

const WIRES = [58, 112];
const GATES = [
  { x: 36, y: 58, name: "H" },
  { x: 36, y: 112, name: "H" },
  { x: 70, y: 58, name: "P" },
  { x: 70, y: 112, name: "P" },
  { x: 134, y: 112, name: "P" },
];

// Two classes of training samples, kept apart by the gap between them
const SAMPLES = Array.from({ length: 12 }, (_, i) => ({
  x: 200 + (i % 3) * 30,
  y: 100 + Math.floor(i / 3) * 34 + (i > 5 ? 22 : 0),
  second: i > 5,
}));

// Circuit, accuracy at 100 samples, a two-qubit chip and the training samples
export default function QuantumArt() {
  return (
    <Scene
      label="Quantum versus classical SVM: a two-qubit circuit, a chart of 89% quantum against 95% classical accuracy, a chip and two groups of samples"
      background="#a9c1ff"
      floor="#e8eeff"
    >
      <Wall color="#2a50b8">
        <rect x="7" y="7" width="192" height="144" fill="#13224f" />
        <text x="18" y="29" fontSize="16" fontWeight="600" fill="#fff">
          2-qubit circuit
        </text>
        <path d={WIRES.map((y) => `M16 ${y}H190`).join("")} stroke="#8ea6ee" strokeWidth="3" />
        <path d="M104 58V121M162 58V121" stroke="#fff" strokeWidth="3" />
        {[104, 162].map((x) => (
          <g key={x}>
            <circle cx={x} cy="58" r="6" fill="#fff" />
            <circle cx={x} cy="112" r="9" fill="#13224f" stroke="#fff" strokeWidth="3" />
            <path d={`M${x - 9} 112h18M${x} 103v18`} stroke="#fff" strokeWidth="3" />
          </g>
        ))}
        {GATES.map((g) => (
          <g key={`${g.x}-${g.y}`} transform={`translate(${g.x} ${g.y})`}>
            <rect x="-12" y="-12" width="24" height="24" fill={g.name === "H" ? "#ffb9a6" : "#ffd45c"} />
            <text y="6" fontSize="16" fontWeight="600" textAnchor="middle" fill="#13224f">
              {g.name}
            </text>
          </g>
        ))}
      </Wall>

      <Panel size={[126, 138]} color="#e8edf0">
        <rect x="5" y="5" width="116" height="128" fill="#fff" />
        <rect x="18" y="38" width="38" height="84" fill="#2a50b8" />
        <rect x="70" y="32" width="38" height="90" fill="#ff8f6b" />
        <text x="37" y="31" fontSize="15" fontWeight="600" textAnchor="middle" fill="#14171f">
          89%
        </text>
        <text x="89" y="25" fontSize="15" fontWeight="600" textAnchor="middle" fill="#14171f">
          95%
        </text>
        <path d="M12 122h102" stroke="#14171f" strokeWidth="3" />
      </Panel>

      <g>
        <Shadow at={[62, 168]} size={[108, 108]} reach={10} />
        <Box at={[62, 168]} size={[108, 108, 10]} color="#1c8a57" />
        <Plane on="top" at={[62, 168, 10]}>
          <path
            d="M12 26H34M12 54H34M12 82H34M74 26H96M74 54H96M74 82H96M26 12V34M54 12V34M82 12V34M26 74V96M54 74V96M82 74V96"
            stroke="#ffd45c"
            strokeWidth="5"
          />
        </Plane>
        <Box at={[88, 194, 10]} size={[56, 56, 20]} color="#4a5a95" />
        <Plane on="top" at={[88, 194, 30]}>
          <path d="M18 38L38 18" stroke="#fff" strokeWidth="4" />
          <circle cx="18" cy="38" r="10" fill="#5fd394" />
          <circle cx="38" cy="18" r="10" fill="#5fd394" />
        </Plane>
      </g>

      {[false, true].map((second) => (
        <g key={String(second)}>
          {SAMPLES.filter((s) => s.second === second).map((s) => (
            <g key={`${s.x}-${s.y}`}>
              <Shadow at={[s.x, s.y]} size={[18, 18]} reach={6} />
              <Box at={[s.x, s.y]} size={[18, 18, 18]} color={second ? "#ff8f6b" : "#4f7bea"} />
            </g>
          ))}
        </g>
      ))}
    </Scene>
  );
}
