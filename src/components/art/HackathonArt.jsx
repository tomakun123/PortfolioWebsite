import Scene, { Box, Panel, Plane, Shadow, Wall } from "./Iso";

// A classroom board, a blocked page and the drone it won, above the podium
export default function HackathonArt() {
  return (
    <Scene
      label="Keylogger for schools: a classroom board, a browser window with a blocked sign and a drone hovering over the first-place step"
      background="#ffc46b"
      floor="#fff1da"
    >
      <Wall color="#8b6b4a">
        <rect x="7" y="7" width="192" height="144" fill="#1c5c3d" />
        <text x="22" y="54" fontSize="34" fontWeight="600" fill="#fff">
          a² + b²
        </text>
        <path d="M24 74h112" stroke="#8fd1ae" strokeWidth="5" />
        <path d="M34 134V92l54 42z" fill="none" stroke="#fff" strokeWidth="5" />
        <circle cx="166" cy="44" r="19" fill="none" stroke="#ffd45c" strokeWidth="5" />
        <path d="M166 25v38M147 44h38" stroke="#ffd45c" strokeWidth="4" />
      </Wall>

      <Panel size={[124, 116]} color="#23262f">
        <rect x="5" y="5" width="114" height="106" fill="#fff" />
        <rect x="5" y="5" width="114" height="18" fill="#c3cdef" />
        <circle cx="62" cy="64" r="28" fill="#fff" stroke="#d63c2f" strokeWidth="9" />
        <path d="M43 45l38 38" stroke="#d63c2f" strokeWidth="9" />
      </Panel>

      <g>
        <Shadow at={[66, 178]} size={[66, 66]} />
        <Box at={[66, 178]} size={[66, 66, 34]} color="#c3cdef" />
        <Plane on="left" at={[66, 244, 34]}>
          <text x="33" y="27" fontSize="26" fontWeight="700" textAnchor="middle" fill="#13224f">
            2
          </text>
        </Plane>
      </g>

      <g>
        <Shadow at={[198, 178]} size={[66, 66]} reach={12} />
        <Box at={[198, 178]} size={[66, 66, 24]} color="#e0a679" />
        <Plane on="left" at={[198, 244, 24]}>
          <text x="33" y="21" fontSize="22" fontWeight="700" textAnchor="middle" fill="#13224f">
            3
          </text>
        </Plane>
      </g>

      <g>
        <Box at={[132, 178]} size={[66, 66, 56]} color="#4f7bea" left="#1b3a8f" right="#13224f" />
        <Plane on="left" at={[132, 244, 56]}>
          <text x="33" y="41" fontSize="34" fontWeight="700" textAnchor="middle" fill="#fff">
            1
          </text>
        </Plane>
      </g>

      <g>
        <Box at={[113, 207, 100]} size={[104, 9, 7]} color="#3a4056" />
        <Box at={[161, 159, 100]} size={[9, 104, 7]} color="#3a4056" />
        <Box at={[143, 189, 90]} size={[44, 44, 28]} color="#ffffff" left="#dfe5f7" right="#b9c4e4" />
        <Plane on="left" at={[143, 233, 118]}>
          <circle cx="22" cy="14" r="9" fill="#13224f" />
          <circle cx="22" cy="14" r="4" fill="#5fd394" />
        </Plane>
        {[
          [165, 161],
          [115, 211],
          [215, 211],
          [165, 261],
        ].map(([x, y]) => (
          <g key={`${x} ${y}`}>
            <Box at={[x - 5, y - 5, 98]} size={[10, 10, 20]} color="#ff8f6b" />
            <Plane on="top" at={[x, y, 120]}>
              <circle r="26" fill="#fff" opacity="0.7" />
              <path d="M-25 0h50" stroke="#13224f" strokeWidth="6" />
            </Plane>
          </g>
        ))}
      </g>
    </Scene>
  );
}
