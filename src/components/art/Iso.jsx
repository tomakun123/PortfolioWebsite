import { project, planeTransform, shade } from "../../utils/iso";

const points = (...corners) =>
  corners.map((c) => project(...c).map((n) => n.toFixed(1)).join(",")).join(" ");

// 2D drawing on a plane: "top" (flat), "left" or "right" (upright)
export function Plane({ on, at, children }) {
  return <g transform={planeTransform(on, ...at)}>{children}</g>;
}

// Solid block. `at` is its back corner, `size` is [x, y, height].
export function Box({ at: [x, y, z = 0], size: [w, d, h], color, left, right }) {
  const X = x + w;
  const Y = y + d;
  const Z = z + h;
  const l = left ?? shade(color, 0.12);
  const r = right ?? shade(color, 0.26);

  return (
    <g strokeWidth="0.8" strokeLinejoin="round">
      <polygon points={points([x, Y, Z], [X, Y, Z], [X, Y, z], [x, Y, z])} fill={l} stroke={l} />
      <polygon points={points([X, Y, Z], [X, y, Z], [X, y, z], [X, Y, z])} fill={r} stroke={r} />
      <polygon points={points([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z])} fill={color} stroke={color} />
    </g>
  );
}

// Shadow on the floor, falling toward the viewer
export function Shadow({ at: [x, y, z = 0], size: [w, d], reach = 16 }) {
  const X = x + w;
  const Y = y + d;
  return (
    <polygon
      points={points(
        [x, Y, z],
        [x + reach, Y + reach, z],
        [X + reach, Y + reach, z],
        [X + reach, y + reach, z],
        [X, y, z],
        [x, y, z],
      )}
      fill="#13224f"
      opacity="0.16"
    />
  );
}

// Big screen standing at the back left. Draw on it in a 206 x 158 space.
export function Wall({ color, children }) {
  return (
    <g>
      <Shadow at={[24, 40]} size={[12, 206]} />
      <Box at={[24, 40]} size={[12, 206, 158]} color={color} />
      <Plane on="right" at={[36, 246, 158]}>
        {children}
      </Plane>
    </g>
  );
}

// Smaller panel standing at the back right. Draw on it in a `size` space.
export function Panel({ size: [w, h], color, children }) {
  return (
    <g>
      <Shadow at={[96, 26]} size={[w, 10]} />
      <Box at={[96, 26]} size={[w, 10, h]} color={color} />
      <Plane on="left" at={[96, 36, h]}>
        {children}
      </Plane>
    </g>
  );
}

// Frame and floor shared by every scene
// Each <g> inside a scene is one object; the home page preview drops them in
// one after another (see .scene-in in src/index.css).
export default function Scene({ label, background, floor, children }) {
  return (
    <svg viewBox="40 14 560 500" role="img" aria-label={label} className="block w-full">
      <rect width="640" height="540" fill={background} />
      <Box at={[0, 0, -20]} size={[300, 300, 20]} color={floor} />
      {children}
    </svg>
  );
}
