import Scene, { Box, Plane, Shadow } from "./Iso";

const LISTINGS = [
  { color: "#635bff", title: 86, detail: 56 },
  { color: "#ff8f6b", title: 70, detail: 64 },
  { color: "#1b3a8f", title: 94, detail: 46 },
  { color: "#ffd45c", title: 62, detail: 58 },
];

// Listings and the extension at the back; the outreach email, billing that
// repairs itself and data security in front
export default function AncadArt() {
  return (
    <Scene
      label="Ancad in one scene: internship listings, a browser extension saving a contact, a personal email, billing that repairs itself and a security lock"
      background="#5fd394"
      floor="#c9f2da"
    >
      {/* Listings */}
      <g>
        <Shadow at={[24, 40]} size={[12, 206]} />
        <Box at={[24, 40]} size={[12, 206, 158]} color="#1c5c3d" />
        <Plane on="right" at={[36, 246, 158]}>
          <rect x="7" y="7" width="192" height="144" fill="#fff" />
          <rect x="7" y="7" width="192" height="30" fill="#0f3d27" />
          <text x="18" y="28" fontSize="17" fontWeight="600" fill="#fff">
            9,000+ listings
          </text>
          {LISTINGS.map((l, i) => (
            <g key={l.color} transform={`translate(18 ${46 + i * 26})`}>
              <rect width="17" height="17" fill={l.color} />
              <rect x="26" y="1" width={l.title} height="6" fill="#14171f" />
              <rect x="26" y="11" width={l.detail} height="4" fill="#b9c2bd" />
              <rect x="140" y="1" width="30" height="14" fill={i === 0 ? "#5fd394" : "#e3f7ec"} />
            </g>
          ))}
        </Plane>
      </g>

      {/* Chrome extension */}
      <g>
        <Shadow at={[88, 24]} size={[118, 10]} />
        <Box at={[88, 24]} size={[118, 10, 136]} color="#e8edf0" />
        <Plane on="left" at={[88, 34, 136]}>
          <rect x="5" y="5" width="108" height="126" fill="#fff" />
          <circle cx="59" cy="36" r="19" fill="#ffd1c2" />
          <circle cx="59" cy="31" r="8" fill="#14171f" />
          <path d="M44 48a15 13 0 0 1 30 0z" fill="#14171f" />
          <rect x="27" y="64" width="64" height="7" fill="#14171f" />
          <rect x="35" y="77" width="48" height="5" fill="#b9c2bd" />
          <rect x="11" y="94" width="96" height="25" fill="#1b3a8f" />
          <text x="59" y="112" fontSize="15" fontWeight="600" textAnchor="middle" fill="#fff">
            Save contact
          </text>
        </Plane>
      </g>

      {/* A saved contact becomes an email */}
      <g>
        <Plane on="top" at={[0, 0]}>
          <path d="M150 56V200" fill="none" stroke="#2a50b8" strokeWidth="5" strokeDasharray="10 8" />
        </Plane>
      </g>

      {/* Billing with a repair loop */}
      <g>
        <Shadow at={[204, 92]} size={[74, 74]} />
        <Box at={[204, 92]} size={[74, 74, 52]} color="#8a84ff" left="#635bff" right="#4a43d6" />
        <Plane on="top" at={[204, 92, 52]}>
          <g fill="none" stroke="#fff" strokeWidth="6">
            <path d="M17 34a21 21 0 0 1 37-10" />
            <path d="M57 40a21 21 0 0 1-37 10" />
          </g>
          <path d="M60 12v18H43zM14 62V44h17z" fill="#fff" />
        </Plane>
        <Plane on="left" at={[204, 166, 52]}>
          <rect x="12" y="13" width="50" height="7" fill="#2f2a99" />
          <path d="M24 36l8 8 17-17" fill="none" stroke="#fff" strokeWidth="5" />
        </Plane>
      </g>

      {/* Personal email coming out of its envelope */}
      <g>
        <Shadow at={[46, 218]} size={[136, 22]} reach={20} />
        <Box at={[46, 218]} size={[136, 22, 66]} color="#0f3d27" />
        <Box at={[58, 226, 20]} size={[112, 4, 108]} color="#ffffff" left="#ffffff" />
        <Plane on="left" at={[58, 230, 128]}>
          <text x="12" y="25" fontSize="19" fontWeight="600" fill="#14171f">
            Hi Maya,
          </text>
          <path d="M12 39h84M12 51h74M12 63h80" stroke="#b9c2bd" strokeWidth="5" />
        </Plane>
        <Plane on="left" at={[46, 240, 66]}>
          <path d="M0 0L68 42L136 0V66H0z" fill="#267a51" />
          <path d="M0 66L56 34M136 66L80 34" stroke="#1c5c3d" strokeWidth="3" />
        </Plane>
      </g>

      {/* Security */}
      <g>
        <Shadow at={[234, 216]} size={[46, 24]} />
        <Plane on="left" at={[234, 228, 78]}>
          <path d="M10 42V22a13 13 0 0 1 26 0V42" fill="none" stroke="#13224f" strokeWidth="8" />
        </Plane>
        <Box at={[234, 216]} size={[46, 24, 42]} color="#ffe08a" left="#ffd45c" right="#e0ac2f" />
        <Plane on="left" at={[234, 240, 42]}>
          <circle cx="23" cy="17" r="6" fill="#13224f" />
          <path d="M23 18v13" stroke="#13224f" strokeWidth="6" />
        </Plane>
      </g>
    </Scene>
  );
}
