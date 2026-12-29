import { useRef } from "react";
import LinkIcon from "./LinkIcon";

// Button that opens a finished video over the page. The browser's own <dialog>
// handles Escape and keyboard focus, and the file only loads once it's opened.
export default function DemoVideo({ label, src, poster, caption, size = [9, 16] }) {
  const ratio = size[0] / size[1];
  const dialog = useRef(null);
  const video = useRef(null);

  const open = () => {
    dialog.current.showModal();
    video.current.play().catch(() => {}); // a browser may block autoplay; the controls still work
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="group inline-flex cursor-pointer items-center gap-2.5 bg-cobalt px-5 py-3 font-semibold text-white hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
      >
        <LinkIcon name="play" />
        {label}
      </button>

      <dialog
        ref={dialog}
        aria-label={caption}
        onClose={() => video.current.pause()}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto max-w-none bg-transparent text-white backdrop:bg-coal/95"
      >
        {/* As wide as the screen allows, while the whole video still fits in height */}
        <div className="p-1.5" style={{ width: `min(100vw - 3rem, (100dvh - 11.5rem) * ${ratio}, 39rem * ${ratio})` }}>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => dialog.current.close()}
              className="cursor-pointer px-1 py-2 font-semibold underline decoration-2 underline-offset-4"
            >
              Close
            </button>
          </div>
          <video ref={video} src={src} poster={poster} controls playsInline preload="none" style={{ aspectRatio: ratio }} className="w-full bg-coal" />
          <p className="mt-3 leading-snug">{caption}</p>
        </div>
      </dialog>
    </>
  );
}
