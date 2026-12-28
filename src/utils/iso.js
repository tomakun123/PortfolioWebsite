// Math for the 3D job illustrations. The floor is a 300 x 300 square: x runs
// down to the right, y runs down to the left, and z goes straight up.
const COS = 0.866;
const ORIGIN = { x: 320, y: 178 };

export function project(x, y, z = 0) {
  return [ORIGIN.x + (x - y) * COS, ORIGIN.y + (x + y) / 2 - z];
}

const PLANES = {
  top: [COS, 0.5, -COS, 0.5], // lying flat
  left: [COS, 0.5, 0, 1], // upright, facing down-left
  right: [COS, -0.5, 0, 1], // upright, facing down-right
};

// SVG transform that lays normal 2D drawing onto one of the planes
export function planeTransform(plane, x, y, z = 0) {
  const values = [...PLANES[plane], ...project(x, y, z)];
  return `matrix(${values.map((n) => n.toFixed(3)).join(" ")})`;
}

// Darkens a hex color, for the sides that face away from the light
export function shade(hex, amount) {
  const channel = (i) =>
    Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - amount))
      .toString(16)
      .padStart(2, "0");
  return `#${channel(1)}${channel(3)}${channel(5)}`;
}
