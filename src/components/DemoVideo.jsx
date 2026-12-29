import { useRef } from "react";
import LinkIcon from "./LinkIcon";

// Button that opens a finished video over the page. The browser's own <dialog>
// handles Escape and keyboard focus, and the file only loads once it's opened.
export default function DemoVideo({ label, src, poster, caption }) {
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
        <div className="w-[min(22rem,calc(100vw-3rem),calc((100dvh-10rem)*0.5625))] p-1.5">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => dialog.current.close()}
              className="cursor-pointer px-1 py-2 font-semibold underline decoration-2 underline-offset-4"
            >
              Close
            </button>
          </div>
          <video ref={video} src={src} poster={poster} controls playsInline preload="none" className="aspect-[9/16] w-full bg-coal" />
          <p className="mt-3 leading-snug">{caption}</p>
        </div>
      </dialog>
    </>
  );
}
