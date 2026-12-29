import Scene, { Box, Panel, Plane, Shadow, Wall } from "./Iso";

// The plant character, the chat with it, and an animal quiz
export default function SproutArt() {
  return (
    <Scene
      label="Sprout: a smiling potted plant between a chat window and an animal quiz with three answers"
      background="#bfe36b"
      floor="#f2fadd"
    >
      <Wall color="#3c6b2a">
        <rect x="7" y="7" width="192" height="144" fill="#fff" />
        <rect x="18" y="20" width="118" height="32" fill="#e3f3c6" />
        <path d="M28 32h92M28 42h60" stroke="#3c6b2a" strokeWidth="5" />
        <rect x="80" y="62" width="108" height="32" fill="#1b3a8f" />
        <path d="M90 74h84M90 84h46" stroke="#fff" strokeWidth="5" />
        <rect x="18" y="104" width="132" height="32" fill="#e3f3c6" />
        <path d="M28 116h108M28 126h74" stroke="#3c6b2a" strokeWidth="5" />
      </Wall>

      <Panel size={[104, 150]} color="#23262f">
        <rect x="5" y="5" width="94" height="140" fill="#fff" />
        <path d="M30 40V16l14 10h16l14-10v24a22 20 0 0 1-44 0z" fill="#ff9b5e" />
        <circle cx="44" cy="40" r="3" fill="#14171f" />
        <circle cx="60" cy="40" r="3" fill="#14171f" />
        <path d="M49 47h6l-3 4z" fill="#14171f" />
        {["Dog", "Cat", "Owl"].map((animal, i) => (
          <g key={animal}>
            <rect x="14" y={70 + i * 24} width="76" height="19" fill={i === 1 ? "#5fd394" : "#e6eaf6"} />
            <text x="52" y={84 + i * 24} fontSize="13" fontWeight="600" textAnchor="middle" fill="#13224f">
              {animal}
            </text>
          </g>
        ))}
      </Panel>

      <g>
        <Shadow at={[126, 170]} size={[84, 84]} />
        <Box at={[132, 176]} size={[72, 72, 50]} color="#e2734c" />
        <Box at={[126, 170, 50]} size={[84, 84, 16]} color="#ff8f6b" />
        <Plane on="top" at={[126, 170, 66]}>
          <rect x="8" y="8" width="68" height="68" fill="#6b4630" />
        </Plane>
        <Plane on="left" at={[132, 248, 50]}>
          <circle cx="24" cy="16" r="4.5" fill="#3f1c10" />
          <circle cx="48" cy="16" r="4.5" fill="#3f1c10" />
          <path d="M25 27a12 10 0 0 0 22 0" fill="none" stroke="#3f1c10" strokeWidth="4.5" />
        </Plane>
      </g>

      <g>
        <Box at={[163, 207, 66]} size={[10, 10, 58]} color="#6fb53f" />
        <Plane on="left" at={[168, 212, 170]}>
          <path d="M0 56C0 20 26 4 60 4 60 40 36 58 0 56z" fill="#4c9a2f" />
          <path d="M4 53L42 20" stroke="#8fd05c" strokeWidth="4" />
        </Plane>
        <Plane on="right" at={[168, 212, 170]}>
          <path d="M0 50C0 50-4 14-46-6-52 26-34 54 0 50z" fill="#5fb53a" />
          <path d="M-3 46L-34 12" stroke="#a5e070" strokeWidth="4" />
        </Plane>
      </g>
    </Scene>
  );
}
