import { useEffect } from "react";

const ACCENT = {
  red: "var(--val-red)",
  teal: "var(--val-teal)",
  gold: "var(--val-gold)",
};

export default function FactCard({ spot, foundCount, total, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <aside className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-[min(380px,calc(100%-2rem))] max-h-[calc(100%-6rem)] overflow-y-auto val-scroll val-panel cut-both p-6 anim-slide-right z-20">
      <span
        aria-hidden
        className="absolute left-0 top-0 bottom-0 w-1"
        style={{ background: ACCENT[spot.accent] ?? ACCENT.red }}
      />
      <div className="flex items-start justify-between gap-4">
        <p className="val-kicker">// Intel recovered</p>
        <button
          onClick={onClose}
          aria-label="Close"
          className="font-cond text-xs tracking-[0.2em] text-[var(--val-gray)] hover:text-[var(--val-red)] transition-colors"
        >
          [ X ]
        </button>
      </div>
      <h2 className="font-display text-4xl tracking-wide mt-2">{spot.callout}</h2>
      {spot.photo && (
        <div className="relative mt-4 cut-both overflow-hidden">
          <img
            src={spot.photo}
            alt={spot.photoAlt ?? ""}
            className="w-full h-48 object-cover object-top"
          />
          {spot.photoCaption && (
            <span className="absolute top-2 left-2 font-cond text-[10px] font-semibold tracking-[0.2em] uppercase bg-[var(--val-bg)]/85 text-[var(--val-red)] px-2 py-1 cut-tl">
              {spot.photoCaption}
            </span>
          )}
          <span aria-hidden className="absolute top-1 right-1 w-4 h-4 border-t-2 border-r-2 border-[var(--val-off)]/60" />
          <span aria-hidden className="absolute bottom-1 left-1 w-4 h-4 border-b-2 border-l-2 border-[var(--val-off)]/60" />
        </div>
      )}
      {spot.video && (
        <div className="relative mt-4 cut-both overflow-hidden mx-auto h-80 aspect-[9/16]">
          <video
            src={spot.video}
            controls
            muted
            autoPlay
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          />
          <span aria-hidden className="absolute top-1 right-1 w-4 h-4 border-t-2 border-r-2 border-[var(--val-off)]/60 pointer-events-none" />
          <span aria-hidden className="absolute top-1 left-1 w-4 h-4 border-t-2 border-l-2 border-[var(--val-off)]/60 pointer-events-none" />
        </div>
      )}
      {spot.facts.map((f) => (
        <div key={f.label} className="mt-4">
          <h3 className="font-cond font-semibold text-sm tracking-[0.2em] uppercase text-[var(--val-off)]/90">
            {f.label}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--val-off)]/75 mt-1">
            {f.blurb}
          </p>
          {f.photo && (
            <div className="relative mt-3 cut-both overflow-hidden">
              <img
                src={f.photo}
                alt={f.photoAlt ?? ""}
                className="w-full h-44 object-cover"
              />
              {f.photoCaption && (
                <span className="absolute top-2 left-2 font-cond text-[10px] font-semibold tracking-[0.2em] uppercase bg-[var(--val-bg)]/85 text-[var(--val-red)] px-2 py-1 cut-tl">
                  {f.photoCaption}
                </span>
              )}
              <span aria-hidden className="absolute top-1 right-1 w-4 h-4 border-t-2 border-r-2 border-[var(--val-off)]/60" />
              <span aria-hidden className="absolute bottom-1 left-1 w-4 h-4 border-b-2 border-l-2 border-[var(--val-off)]/60" />
            </div>
          )}
        </div>
      ))}
      <p className="font-cond text-[10px] tracking-[0.25em] uppercase text-[var(--val-gray)] mt-5">
        Intel {foundCount}/{total} recovered
      </p>
    </aside>
  );
}
