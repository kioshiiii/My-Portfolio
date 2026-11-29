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
    <figure className="photo-card">
      <div
        ref={frameRef}
        className="photo-frame"
        onPointerEnter={enterReveal}
        onPointerMove={updateReveal}
        onPointerLeave={leaveReveal}
      >
        {!failed && src ? (
          <>
            <img
              className="photo-main"
              src={src}
              alt={caption}
              onError={() => setFailed(true)}
            />
            {hoverSrc && (
              <img
                className="photo-hover"
                src={hoverSrc}
                alt=""
                aria-hidden="true"
              />
            )}
          </>
        ) : (
          <span className="photo-placeholder">Your photo</span>
        )}
      </div>
      <figcaption className="photo-caption">{caption}</figcaption>
    </figure>
  );
}
