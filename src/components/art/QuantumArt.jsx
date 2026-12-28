import ArtFrame from "./ArtFrame";

const WIRES = [120, 240];

function Gate({ x, y, label, fill }) {
  return (
    <>
      <rect x={x - 27} y={y - 27} width="54" height="54" fill={fill} />
      <text x={x} y={y + 8} textAnchor="middle" fontSize="22" fontWeight="600" fill="#13224f">
        {label}
      </text>
    </>
  );
}

function Cnot({ x }) {
  return (
    <g fill="none" stroke="#fff" strokeWidth="3">
      <path d={`M${x} 120V260M${x - 20} 240h40`} />
      <circle cx={x} cy="120" r="7" fill="#fff" />
      <circle cx={x} cy="240" r="20" />
    </g>
  );
}

// The two-qubit ZZ feature map
export default function QuantumArt() {
  return (
    <ArtFrame label="A two-qubit quantum circuit" background="#2a50b8">
      <path d="M80 120H560M80 240H560" stroke="#fff" strokeWidth="2.5" />
      {WIRES.map((y) => (
        <g key={y}>
          <text x="26" y={y + 9} fontSize="28" fontStyle="italic" fontFamily="Cambria Math, STIX Two Text, Georgia, serif" fill="#fff">
            |0⟩
          </text>
          <Gate x={130} y={y} label="H" fill="#ffd1c2" />
          <Gate x={215} y={y} label="P" fill="#ffe08a" />
          <rect x="528" y={y - 27} width="54" height="54" fill="#fff" />
          <path d={`M540 ${y + 11}a15 15 0 0 1 30 0M555 ${y + 11}l12 -23`} fill="none" stroke="#13224f" strokeWidth="3" />
        </g>
      ))}
      <Cnot x={300} />
      <Gate x={385} y={240} label="P" fill="#ff8f6b" />
      <Cnot x={470} />
    </ArtFrame>
  );
}
