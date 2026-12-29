import Scene, { Box, Panel, Plane, Shadow, Wall } from "./Iso";

// A classroom board, the countdown and first place on the podium
export default function HackathonArt() {
  return (
    <Scene
      label="Education hackathon win: a classroom board, a countdown clock and a trophy on the first-place step"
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

      <Panel size={[116, 124]} color="#23262f">
        <rect x="5" y="5" width="106" height="114" fill="#fff" />
        <circle cx="58" cy="62" r="42" fill="#ffe3d9" stroke="#14171f" strokeWidth="6" />
        <path d="M58 62V20a42 42 0 1 1-36 63z" fill="#ff8f6b" />
        <path d="M58 32v30L36 76" fill="none" stroke="#14171f" strokeWidth="7" />
        <circle cx="58" cy="62" r="6" fill="#14171f" />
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
        <Box at={[148, 194, 56]} size={[34, 34, 10]} color="#8b6b4a" />
        <Box at={[159, 205, 66]} size={[12, 12, 16]} color="#ffd45c" />
        <Box at={[132, 207, 104]} size={[10, 8, 22]} color="#e0ac2f" />
        <Box at={[142, 188, 82]} size={[46, 46, 44]} color="#ffe08a" left="#ffd45c" right="#e0ac2f" />
        <Box at={[188, 207, 104]} size={[10, 8, 22]} color="#e0ac2f" />
        <Plane on="top" at={[142, 188, 126]}>
          <rect x="6" y="6" width="34" height="34" fill="#b9851a" />
        </Plane>
        <Plane on="left" at={[142, 234, 126]}>
          <path d="M23 8l4.5 9.5 10.5 1.5-7.5 7.300 1.800 10.200-9.300-4.900-9.300 4.900 1.800-10.200L8 19l10.5-1.5z" fill="#fff" />
        </Plane>
      </g>
    </Scene>
  );
}
