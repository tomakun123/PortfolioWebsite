const INPUTS = [8, 24, 40];

// The symbol beside the name: a neural network whose output is a qubit, drawn
// as a Bloch sphere. The arrow turns as the page scrolls (see src/index.css).
export default function HeaderMark({ className }) {
  return (
    <svg viewBox="0 0 76 48" aria-hidden="true" className={className} fill="none" stroke="#1b3a8f" strokeWidth="3">
      {INPUTS.map((y) => (
        <path key={y} d={`M7 ${y}L53 24`} strokeWidth="2.5" />
      ))}
      {INPUTS.map((y) => (
        <circle key={y} cx="7" cy={y} r="5.5" fill="#1b3a8f" stroke="none" />
      ))}
      <circle cx="53" cy="24" r="21" fill="#fff" />
      <ellipse cx="53" cy="24" rx="21" ry="7.5" strokeWidth="2" strokeDasharray="3.5 3" />
      <g className="qubit-arrow">
        <path d="M53 24V9" stroke="#14171f" strokeLinecap="round" />
        <circle cx="53" cy="9" r="4.5" fill="#5fd394" stroke="#14171f" strokeWidth="2.5" />
      </g>
      <circle cx="53" cy="24" r="2.5" fill="#14171f" stroke="none" />
    </svg>
  );
}
