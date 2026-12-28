// The two symbols beside the name in the header: a qubit drawn as a Bloch
// sphere, and a small neural network. Decorative, so hidden from screen readers.

export function QubitMark({ className }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className} fill="none" stroke="#1b3a8f" strokeWidth="3">
      <circle cx="24" cy="24" r="21" />
      <ellipse cx="24" cy="24" rx="21" ry="7.5" strokeWidth="2" strokeDasharray="3.5 3" />
      <g className="qubit-arrow">
        <path d="M24 24V9" stroke="#14171f" strokeLinecap="round" />
        <circle cx="24" cy="9" r="4.5" fill="#5fd394" stroke="#14171f" strokeWidth="2.5" />
      </g>
      <circle cx="24" cy="24" r="2.5" fill="#14171f" stroke="none" />
    </svg>
  );
}

const LAYERS = [
  [[7, 14], [7, 34]],
  [[27, 7], [27, 24], [27, 41]],
  [[47, 24]],
];

export function NetworkMark({ className }) {
  return (
    <svg viewBox="0 0 54 48" aria-hidden="true" className={className}>
      <g stroke="#1b3a8f" strokeWidth="2">
        {LAYERS.slice(0, -1).flatMap((layer, i) =>
          layer.flatMap(([x1, y1]) =>
            LAYERS[i + 1].map(([x2, y2]) => <path key={`${x1}-${y1}-${x2}-${y2}`} d={`M${x1} ${y1}L${x2} ${y2}`} />),
          ),
        )}
      </g>
      {LAYERS.flat().map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="5.5" fill={x === 47 ? "#5fd394" : "#1b3a8f"} stroke={x === 47 ? "#14171f" : "none"} strokeWidth="2.5" />
      ))}
    </svg>
  );
}
