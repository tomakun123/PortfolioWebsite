import Scene, { Box, Panel, Plane, Shadow, Wall } from "./Iso";

const MODES = [
  { name: "CBC", x: 54, height: 34, color: "#c3cdef" },
  { name: "GCM", x: 134, height: 66, color: "#5fd394", left: "#1c8a57", right: "#146842", pick: true },
  { name: "CTR", x: 214, height: 34, color: "#ffb59e" },
];

// The decision tree, one question from the quiz, and the mode it picks
export default function AesArt() {
  return (
    <Scene
      label="AES mode advisor: a decision tree with one path lit up, a quiz question and three blocks named CBC, GCM and CTR, with GCM chosen"
      background="#7fd6c9"
      floor="#e2f7f3"
    >
      <Wall color="#1d5a54">
        <rect x="7" y="7" width="192" height="144" fill="#0f3a36" />
        <path d="M103 34L56 78M56 78L30 124M56 78L80 124M150 78L176 124" stroke="#3f7f78" strokeWidth="5" />
        <path d="M103 34L150 78L128 124" fill="none" stroke="#ffd45c" strokeWidth="6" />
        <circle cx="56" cy="78" r="12" fill="#7fd6c9" />
        <circle cx="30" cy="124" r="10" fill="#c3cdef" />
        <circle cx="80" cy="124" r="10" fill="#c3cdef" />
        <circle cx="176" cy="124" r="10" fill="#c3cdef" />
        <circle cx="103" cy="34" r="14" fill="#ffd45c" />
        <circle cx="150" cy="78" r="12" fill="#ffd45c" />
        <circle cx="128" cy="124" r="13" fill="#5fd394" />
      </Wall>

      <Panel size={[126, 134]} color="#23262f">
        <rect x="5" y="5" width="116" height="124" fill="#fff" />
        <text x="63" y="30" fontSize="17" fontWeight="600" textAnchor="middle" fill="#14171f">
          Big files?
        </text>
        {["Yes", "No", "Not sure"].map((answer, i) => (
          <g key={answer}>
            <rect x="15" y={42 + i * 28} width="96" height="22" fill={i === 0 ? "#1b3a8f" : "#e6eaf6"} />
            <text x="25" y={58 + i * 28} fontSize="14" fontWeight="600" fill={i === 0 ? "#fff" : "#13224f"}>
              {answer}
            </text>
          </g>
        ))}
      </Panel>

      {MODES.map((m) => (
        <g key={m.name}>
          <Shadow at={[m.x, 186]} size={[66, 66]} reach={12} />
          <Box at={[m.x, 186]} size={[66, 66, m.height]} color={m.color} left={m.left} right={m.right} />
          {m.pick && (
            <Plane on="top" at={[m.x, 186, m.height]}>
              <path d="M16 34l12 12 23-26" fill="none" stroke="#0f3d27" strokeWidth="8" />
            </Plane>
          )}
          <Plane on="left" at={[m.x, 252, m.height]}>
            <text x="33" y={m.height / 2 + 7} fontSize="20" fontWeight="700" textAnchor="middle" fill={m.pick ? "#fff" : "#13224f"}>
              {m.name}
            </text>
          </Plane>
        </g>
      ))}
    </Scene>
  );
}
