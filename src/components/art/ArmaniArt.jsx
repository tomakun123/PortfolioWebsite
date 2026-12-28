import Scene, { Box, Plane, Shadow } from "./Iso";

const ACCOUNTS = [
  { color: "#ff8f6b", width: 44, on: true },
  { color: "#1b3a8f", width: 34, on: true },
  { color: "#5fd394", width: 48, on: false },
];

// A store being set up: the shopfront, staff accounts, and a counter with a
// laptop, tablet and printer, plus an RFID scanner reading a delivery
export default function ArmaniArt() {
  return (
    <Scene
      label="Giorgio Armani in one scene: a store being set up with staff accounts, a laptop, a tablet, a printer, an RFID scanner and a delivery box"
      background="#dccbb2"
      floor="#f6eee1"
    >
      {/* Shopfront */}
      <Shadow at={[14, 34]} size={[36, 222]} />
      <Box at={[14, 34]} size={[36, 222, 156]} color="#4a4e5a" right="#23262f" left="#14171f" />
      <Plane on="right" at={[50, 256, 156]}>
        <text x="111" y="30" fontSize="20" fontWeight="600" textAnchor="middle" fill="#f6eee1">
          9 stores
        </text>
        <rect x="12" y="62" width="66" height="78" fill="#ffe9b8" />
        <rect x="144" y="62" width="66" height="78" fill="#ffe9b8" />
        <rect x="90" y="58" width="42" height="98" fill="#8b6b4a" />
        <path d="M111 58v98" stroke="#23262f" strokeWidth="3" />
        <path d="M105 104v16M117 104v16" stroke="#ffe9b8" strokeWidth="3" />
        {[45, 177].map((x) => (
          <g key={x} transform={`translate(${x} 72)`}>
            <circle cy="6" r="6" fill="#dccbb2" />
            <path d="M-17 20L-6 13H6L17 20 14 50H-14z" fill="#14171f" />
            <path d="M-6 13L0 32 6 13z" fill="#fff" />
            <path d="M0 16v14" stroke="#ff6b4a" strokeWidth="3" />
            <path d="M0 50v18M-8 68H8" stroke="#8b6b4a" strokeWidth="3" />
          </g>
        ))}
      </Plane>
      <Box at={[50, 40, 98]} size={[20, 210, 7]} color="#8b2f2a" />

      {/* Staff accounts */}
      <Shadow at={[104, 24]} size={[130, 10]} />
      <Box at={[104, 24]} size={[130, 10, 138]} color="#5b6070" />
      <Plane on="left" at={[104, 34, 138]}>
        <rect x="5" y="5" width="120" height="128" fill="#fff" />
        <rect x="5" y="5" width="120" height="28" fill="#0078d4" />
        <text x="14" y="25" fontSize="16" fontWeight="600" fill="#fff">
          Accounts
        </text>
        {ACCOUNTS.map((a, i) => (
          <g key={a.color} transform={`translate(14 ${43 + i * 28})`}>
            <circle cx="9" cy="9" r="9" fill={a.color} />
            <path d={`M26 9h${a.width}`} stroke="#14171f" strokeWidth="6" />
            <rect x="80" y="1" width="24" height="15" rx="7.5" fill={a.on ? "#1c8a57" : "#c4c8d0"} />
            <circle cx={a.on ? 96 : 88} cy="8.5" r="5" fill="#fff" />
          </g>
        ))}
      </Plane>

      {/* Counter */}
      <Shadow at={[110, 116]} size={[172, 60]} reach={18} />
      <Box at={[110, 116]} size={[172, 60, 48]} color="#c98f5e" />
      <Plane on="left" at={[110, 176, 48]}>
        <path d="M57 0v48M115 0v48" stroke="#8b6b4a" strokeWidth="2.5" />
      </Plane>
      {/* Laptop */}
      <Box at={[116, 126, 48]} size={[58, 44, 4]} color="#c4c8d0" />
      <Box at={[116, 124, 52]} size={[58, 4, 42]} color="#8b909c" />
      <Plane on="left" at={[116, 128, 94]}>
        <rect x="3" y="3" width="52" height="36" fill="#0078d4" />
        <path d="M18 12h10v8H18zM31 12h10v8H31zM18 23h10v8H18zM31 23h10v8H31z" fill="#fff" />
      </Plane>
      <Plane on="top" at={[116, 126, 52]}>
        <path d="M7 11h44M7 19h44M7 27h44" stroke="#5b6070" strokeWidth="4" />
      </Plane>
      {/* Tablet on a stand */}
      <Box at={[188, 140, 48]} size={[24, 18, 5]} color="#c4c8d0" />
      <Box at={[180, 146, 53]} size={[40, 5, 50]} color="#23262f" />
      <Plane on="left" at={[180, 151, 103]}>
        <rect x="4" y="4" width="32" height="42" fill="#bfe3ff" />
        <path d="M9 13h22M9 21h15" stroke="#1b3a8f" strokeWidth="4" />
        <rect x="9" y="30" width="22" height="10" fill="#1b3a8f" />
      </Plane>
      {/* Printer with a receipt */}
      <Box at={[232, 124, 48]} size={[42, 40, 24]} color="#5b6070" />
      <Box at={[240, 138, 72]} size={[26, 3, 26]} color="#ffffff" left="#ffffff" />
      <Plane on="left" at={[240, 141, 98]}>
        <path d="M4 7h18M4 13h13M4 19h16" stroke="#9aa0ad" strokeWidth="2.5" />
      </Plane>

      {/* Delivery with an RFID tag being scanned */}
      <Shadow at={[54, 200]} size={[70, 66]} />
      <Box at={[54, 200]} size={[70, 66, 52]} color="#e3bd8c" />
      <Plane on="top" at={[54, 200, 52]}>
        <rect x="28" width="13" height="66" fill="#f6eee1" />
      </Plane>
      <Plane on="left" at={[54, 266, 52]}>
        <rect x="28" width="13" height="16" fill="#f6eee1" />
        <rect x="36" y="24" width="26" height="19" fill="#fff" />
        <path d="M41 29v9M46 29v9M50 29v9M56 29v9" stroke="#14171f" strokeWidth="2.5" />
      </Plane>
      <Shadow at={[184, 214]} size={[62, 42]} reach={10} />
      <Box at={[184, 214]} size={[62, 42, 6]} color="#5b6070" />
      <Box at={[212, 226, 6]} size={[20, 18, 34]} color="#23262f" />
      <Box at={[186, 220, 40]} size={[58, 30, 16]} color="#23262f" />
      <Box at={[180, 222, 42]} size={[6, 26, 12]} color="#ff6b4a" />
      <Plane on="top" at={[186, 220, 56]}>
        <rect x="8" y="4" width="30" height="22" fill="#bfe3ff" />
        <path d="M14 11h18M14 19h11" stroke="#1b3a8f" strokeWidth="4" />
        <circle cx="48" cy="15" r="5" fill="#ffd45c" />
      </Plane>
      <Plane on="left" at={[137, 235, 68]}>
        <g fill="none" stroke="#ff6b4a" strokeWidth="5">
          <path d="M26 10a18 18 0 0 0 0 22" />
          <path d="M14 3a30 30 0 0 0 0 36" />
        </g>
      </Plane>
    </Scene>
  );
}
