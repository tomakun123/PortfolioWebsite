import Scene, { Box, Panel, Plane, Shadow, Wall } from "./Iso";

const TIMERS = ["30 min", "60 min", "120 min"];

// A PC that stays awake, the timer menu and the coffee behind the name
export default function CaffeinatedArt() {
  return (
    <Scene
      label="Caffeinated Windows: a PC screen that stays awake, a menu of 30, 60 and 120 minute timers and a cup of coffee"
      background="#e0b98f"
      floor="#f8ecdf"
    >
      <Wall color="#23262f">
        <rect x="7" y="7" width="192" height="144" fill="#0078d4" />
        <circle cx="103" cy="66" r="24" fill="#ffd45c" />
        <path
          d="M103 28v-10M103 104v10M65 66h-10M141 66h10M76 39l-7-7M130 39l7-7M76 93l-7 7M130 93l7 7"
          stroke="#ffd45c"
          strokeWidth="6"
        />
        <rect x="7" y="129" width="192" height="22" fill="#13224f" />
        <path d="M15 134h5v5h-5zM22 134h5v5h-5zM15 141h5v5h-5zM22 141h5v5h-5z" fill="#fff" />
        <rect x="160" y="133" width="14" height="14" fill="#5fd394" />
        <path d="M180 140h12" stroke="#fff" strokeWidth="4" />
      </Wall>

      <Panel size={[118, 134]} color="#e8edf0">
        <rect x="5" y="5" width="108" height="124" fill="#fff" />
        <text x="16" y="27" fontSize="16" fontWeight="600" fill="#14171f">
          Stay awake
        </text>
        {TIMERS.map((t, i) => (
          <g key={t}>
            <rect x="14" y={38 + i * 29} width="90" height="23" fill={i === 1 ? "#1b3a8f" : "#e8edf5"} />
            <text x="24" y={55 + i * 29} fontSize="15" fontWeight="600" fill={i === 1 ? "#fff" : "#14171f"}>
              {t}
            </text>
          </g>
        ))}
      </Panel>

      <g>
        <Shadow at={[62, 160]} size={[122, 122]} reach={6} />
        <Box at={[62, 160]} size={[122, 122, 8]} color="#ffffff" />
      </g>

      <g>
        {/* Cup, coffee, bolt, handle, steam */}
        <Box at={[84, 182, 8]} size={[76, 76, 62]} color="#ffb9a6" left="#ff8f6b" right="#e06b45" />
        <Plane on="top" at={[84, 182, 70]}>
          <rect x="7" y="7" width="62" height="62" fill="#4a2c1a" />
          <path d="M20 44c10-14 26 8 38-8" fill="none" stroke="#c98f5e" strokeWidth="6" />
        </Plane>
        <Plane on="left" at={[84, 258, 70]}>
          <path d="M42 10L24 36h13l-5 18 21-28H39z" fill="#fff" />
        </Plane>
        <Box at={[160, 212, 22]} size={[24, 14, 10]} color="#ffb9a6" left="#ff8f6b" right="#e06b45" />
        <Box at={[174, 212, 32]} size={[10, 14, 16]} color="#ffb9a6" left="#ff8f6b" right="#e06b45" />
        <Box at={[160, 212, 48]} size={[24, 14, 10]} color="#ffb9a6" left="#ff8f6b" right="#e06b45" />
        <path d="M222 240c-12-14 12-22 0-38M250 236c-12-14 12-22 0-38" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      </g>

      <g>
        {/* The tray switch, turned on */}
        <Shadow at={[212, 120]} size={[70, 44]} reach={10} />
        <Box at={[212, 120]} size={[70, 44, 14]} color="#5fd394" />
        <Box at={[246, 125, 14]} size={[31, 34, 14]} color="#ffffff" />
      </g>
    </Scene>
  );
}
