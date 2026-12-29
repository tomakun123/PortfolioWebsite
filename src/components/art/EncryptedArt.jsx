import Scene, { Box, Panel, Plane, Shadow, Wall } from "./Iso";

const ROWS = [0, 1, 2, 3, 4];

// A table nobody can read, a server working on locked data, and the one answer
export default function EncryptedArt() {
  return (
    <Scene
      label="Analytics on encrypted data: a table of hidden values, a server with a padlock on it and a card with the decrypted average"
      background="#c9b6f2"
      floor="#f1ebfd"
    >
      <Wall color="#4b3a86">
        <rect x="7" y="7" width="192" height="144" fill="#241a4d" />
        <rect x="7" y="7" width="192" height="26" fill="#6d55bd" />
        {ROWS.map((r) => (
          <g key={r}>
            <rect x="18" y={44 + r * 21} width="34" height="9" fill="#8f7bd6" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
              <circle key={c} cx={70 + c * 15} cy={48.5 + r * 21} r="4.5" fill={r === 2 ? "#ffd45c" : "#c9b6f2"} />
            ))}
          </g>
        ))}
      </Wall>

      <Panel size={[118, 124]} color="#e8edf0">
        <rect x="5" y="5" width="108" height="114" fill="#fff" />
        <text x="59" y="33" fontSize="17" fontWeight="600" textAnchor="middle" fill="#14171f">
          Average
        </text>
        <rect x="16" y="46" width="86" height="34" fill="#d3f0e0" />
        <path d="M44 63l10 10 20-21" fill="none" stroke="#1c8a57" strokeWidth="7" />
        <path d="M16 94h86M16 106h56" stroke="#c3cdef" strokeWidth="6" />
      </Panel>

      <g>
        <Shadow at={[86, 160]} size={[104, 92]} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Box at={[86, 160, i * 30]} size={[104, 92, 27]} color="#dfe5f7" left="#b9c4e4" right="#8d9ac4" />
            <Plane on="left" at={[86, 252, i * 30 + 27]}>
              <rect x="9" y="9" width="46" height="9" fill="#13224f" />
              <circle cx="78" cy="13.5" r="4.5" fill="#5fd394" />
              <circle cx="92" cy="13.5" r="4.5" fill={i === 1 ? "#ffd45c" : "#5fd394"} />
            </Plane>
          </g>
        ))}
      </g>

      <g>
        <Shadow at={[214, 214]} size={[56, 26]} reach={12} />
        <Plane on="left" at={[214, 227, 98]}>
          <path d="M12 52V28a16 16 0 0 1 32 0v24" fill="none" stroke="#4b3a86" strokeWidth="9" />
        </Plane>
        <Box at={[214, 214]} size={[56, 26, 50]} color="#ffe08a" left="#ffd45c" right="#e0ac2f" />
        <Plane on="left" at={[214, 240, 50]}>
          <circle cx="28" cy="20" r="7" fill="#13224f" />
          <path d="M28 20v16" stroke="#13224f" strokeWidth="6" />
        </Plane>
      </g>
    </Scene>
  );
}
