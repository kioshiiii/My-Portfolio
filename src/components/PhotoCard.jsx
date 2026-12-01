import { useRef, useState } from "react";

/**
 * Shows `src` if it loads. Otherwise shows a placeholder.
 */
export default function PhotoCard({ src, hoverSrc, caption }) {
  const [failed, setFailed] = useState(false);
  const frameRef = useRef(null);

  const updateReveal = (event) => {
    const frame = frameRef.current;
    if (!frame) return;

    const bounds = frame.getBoundingClientRect();
    frame.style.setProperty("--mouse-x", `${event.clientX - bounds.left}px`);
    frame.style.setProperty("--mouse-y", `${event.clientY - bounds.top}px`);
  };

  const enterReveal = (event) => {
    updateReveal(event);
    frameRef.current?.style.setProperty("--reveal-size", "72px");
  };

  const leaveReveal = () => {
    frameRef.current?.style.setProperty("--reveal-size", "0px");
  };

  return (
    <figure className="m-0 max-w-[320px] border border-line bg-surface p-3 pb-[10px] shadow-[0_24px_50px_-24px_rgba(15,23,42,.25)]">
      <div
        ref={frameRef}
        className="relative block aspect-[294/368] overflow-hidden rounded-[14px] bg-slate-100"
        onPointerEnter={enterReveal}
        onPointerMove={updateReveal}
        onPointerLeave={leaveReveal}
      >
        {!failed && src ? (
          <>
            <img
              className="absolute inset-0 z-[1] h-full w-full object-cover"
              src={src}
              alt={caption}
              onError={() => setFailed(true)}
            />
            {hoverSrc && (
              <img
                className="absolute inset-0 z-[2] h-full w-full object-cover transition-[clip-path] duration-[140ms] ease-out [clip-path:circle(var(--reveal-size,0px)_at_var(--mouse-x,50%)_var(--mouse-y,50%))] pointer-events-none"
                src={hoverSrc}
                alt=""
                aria-hidden="true"
              />
            )}
          </>
        ) : (
          <span className="absolute inset-0 grid place-items-center font-mono text-xs uppercase tracking-[.2em] text-muted">Your photo</span>
        )}
      </div>
      <figcaption className="pt-3 text-center font-mono text-xs uppercase tracking-[.18em] text-muted">{caption}</figcaption>
    </figure>
  );
}
