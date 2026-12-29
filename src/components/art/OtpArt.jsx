import Scene, { Box, Panel, Plane, Shadow, Wall } from "./Iso";

const TILES = [0, 1, 2, 3, 4, 5, 6, 7];
const PEOPLE = [
  { color: "#ff8f6b", x: 48, y: 152 },
  { color: "#4f7bea", x: 248, y: 152 },
  { color: "#5fd394", x: 48, y: 226 },
  { color: "#ffd45c", x: 248, y: 226 },
];
const CIPHER = ["0110 1011", "1101 0010", "0011 1110", "1000 0111"];

// Two pads on the floor, each used up from both ends, with one free tile left
// in the middle so the two people never touch the same key
export default function OtpArt() {
  return (
    <Scene
      label="Four-party one-time pad: four people use up two strips of key tiles from opposite ends and never meet"
      background="#ff9fae"
      floor="#ffeaed"
    >
      <Wall color="#7c2f4c">
        <rect x="7" y="7" width="192" height="144" fill="#3f1428" />
        {CIPHER.map((line, i) => (
          <text key={line} x="20" y={42 + i * 31} fontSize="27" fontWeight="600" fill={i % 2 ? "#ffd45c" : "#ff9fae"}>
            {line}
          </text>
        ))}
      </Wall>

      <Panel size={[118, 112]} color="#e8edf0">
        <rect x="5" y="5" width="108" height="102" fill="#fff" />
        <circle cx="38" cy="54" r="19" fill="none" stroke="#1b3a8f" strokeWidth="9" />
        <path d="M57 54h42M84 54v17M97 54v13" fill="none" stroke="#1b3a8f" strokeWidth="9" />
      </Panel>

      {[0, 1].map((row) => (
        <g key={row}>
          <Shadow at={[84, 156 + row * 74]} size={[160, 30]} reach={8} />
          {TILES.map((i) => {
            const free = i === 4 - row;
            const person = PEOPLE[row * 2 + (i < 4 - row ? 0 : 1)];
            return (
              <Box key={i} at={[84 + i * 20, 156 + row * 74]} size={[18, 30, free ? 5 : 12]} color={free ? "#ffffff" : person.color} />
            );
          })}
        </g>
      ))}

      {PEOPLE.map((p) => (
        <g key={p.color}>
          <Shadow at={[p.x, p.y]} size={[32, 32]} reach={10} />
          <Box at={[p.x, p.y]} size={[32, 32, 40]} color={p.color} />
          <Box at={[p.x + 5, p.y + 5, 42]} size={[22, 22, 22]} color="#ffe3d3" />
          <Plane on="left" at={[p.x + 5, p.y + 27, 64]}>
            <circle cx="7" cy="11" r="2.5" fill="#14171f" />
            <circle cx="15" cy="11" r="2.5" fill="#14171f" />
          </Plane>
        </g>
      ))}
    </Scene>
  );
}
