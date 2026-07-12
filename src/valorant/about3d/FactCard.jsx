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
      {spot.facts.map((f) => (
        <div key={f.label} className="mt-4">
          <h3 className="font-cond font-semibold text-sm tracking-[0.2em] uppercase text-[var(--val-off)]/90">
            {f.label}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--val-off)]/75 mt-1">
            {f.blurb}
          </p>
        </div>
      ))}
      <p className="font-cond text-[10px] tracking-[0.25em] uppercase text-[var(--val-gray)] mt-5">
        Intel {foundCount}/{total} recovered
      </p>
    </aside>
  );
}
