// Shared 16:9 frame for the flat illustrations. `label` is read by screen readers.
export default function ArtFrame({ label, background, children }) {
  return (
    <svg viewBox="0 0 640 360" role="img" aria-label={label} className="block w-full">
      <rect width="640" height="360" fill={background} />
      {children}
    </svg>
  );
}
