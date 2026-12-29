import Scene, { Box, Panel, Plane, Shadow, Wall } from "./Iso";

// This site: the page itself, the code behind it, a phone and its sections
// as building blocks
export default function PortfolioArt() {
  return (
    <Scene
      label="This portfolio website: the home page in a browser, its code, the phone version and colored building blocks"
      background="#b9c4e4"
      floor="#eef1fa"
    >
      <Wall color="#4a5a95">
        <rect x="7" y="7" width="192" height="144" fill="#fff" />
        <rect x="7" y="7" width="192" height="16" fill="#dfe5f8" />
        <circle cx="17" cy="15" r="4" fill="#ff8f6b" />
        <circle cx="29" cy="15" r="4" fill="#ffd45c" />
        <circle cx="41" cy="15" r="4" fill="#5fd394" />
        <path d="M18 42h82M18 58h62" stroke="#14171f" strokeWidth="11" />
        <path d="M18 76h74" stroke="#1b3a8f" strokeWidth="5" />
        <rect x="18" y="86" width="38" height="14" fill="#1b3a8f" />
        <rect x="136" y="34" width="50" height="62" fill="#ffd1c2" />
        <circle cx="161" cy="58" r="11" fill="#14171f" />
        <path d="M143 96a18 20 0 0 1 36 0z" fill="#1b3a8f" />
        <rect x="7" y="112" width="192" height="39" fill="#13224f" />
        <path d="M18 122h46v20H18zM74 122h46v20H74zM130 122h46v20h-46z" fill="#8ea6ee" />
      </Wall>

      <Panel size={[122, 138]} color="#23262f">
        <rect x="5" y="5" width="112" height="128" fill="#14171f" />
        <g strokeWidth="6">
          <path d="M15 24h26M27 40h40M39 56h30M39 72h48M27 88h28M15 104h20" stroke="#8ea6ee" />
          <path d="M47 24h34M75 56h26M61 88h20" stroke="#5fd394" />
          <path d="M73 40h30M41 104h14" stroke="#ffd45c" />
        </g>
      </Panel>

      <g>
        <Shadow at={[74, 214]} size={[64, 10]} />
        <Box at={[74, 214]} size={[64, 10, 104]} color="#23262f" />
        <Plane on="left" at={[74, 224, 104]}>
          <rect x="5" y="6" width="54" height="92" fill="#fff" />
          <path d="M12 20h36M12 31h26" stroke="#14171f" strokeWidth="7" />
          <rect x="12" y="42" width="26" height="9" fill="#1b3a8f" />
          <rect x="5" y="62" width="54" height="36" fill="#13224f" />
          <rect x="12" y="69" width="40" height="22" fill="#5fd394" />
        </Plane>
      </g>

      <g>
        <Shadow at={[176, 150]} size={[108, 108]} reach={10} />
        <Box at={[176, 150]} size={[108, 108, 24]} color="#1b3a8f" />
      </g>
      <g>
        <Box at={[176, 150, 24]} size={[50, 108, 24]} color="#5fd394" />
        <Box at={[230, 150, 24]} size={[54, 50, 24]} color="#ffd45c" />
      </g>
      <g>
        <Box at={[230, 206, 24]} size={[54, 52, 24]} color="#ff8f6b" />
        <Box at={[176, 150, 48]} size={[50, 50, 24]} color="#ffffff" />
      </g>
    </Scene>
  );
}
