import { useEffect, useRef, useState } from "react";

// Whisper-style toast that nudges visitors toward the red PLAY easter egg
// from any non-home tab. Dismissing it (✕ or following the hint) keeps it
// quiet for the rest of the session.
export default function EggHint({ active, onSelect }) {
  const [visible, setVisible] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    clearTimeout(timer.current);
    setVisible(false);
    if (active === "HOME" || sessionStorage.getItem("val-egg-hint")) return;
    timer.current = setTimeout(() => setVisible(true), 3500);
    return () => clearTimeout(timer.current);
  }, [active]);

  const dismiss = () => {
    sessionStorage.setItem("val-egg-hint", "1");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed left-3 md:left-4 bottom-3 z-40 anim-fade-up">
      <div className="flex items-start gap-3 border border-[var(--val-line)] bg-[rgba(8,14,20,0.85)] backdrop-blur-sm px-3 py-2 max-w-xs md:max-w-sm shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
        <p className="font-cond text-xs md:text-sm leading-relaxed text-[var(--val-off)]/90">
          <span className="font-semibold text-[var(--val-gold)]">[DEV]:</span>{" "}
          psst — the red{" "}
          <button
            onClick={() => {
              dismiss();
              onSelect("HOME");
            }}
            className="font-semibold text-[var(--val-red)] underline underline-offset-2 hover:brightness-125 transition-all cursor-pointer"
          >
            PLAY
          </button>{" "}
          on the home screen isn't just a title 👀
        </p>
        <button
          onClick={dismiss}
          aria-label="Dismiss hint"
          className="font-cond text-[10px] text-[var(--val-gray)] hover:text-[var(--val-off)] transition-colors cursor-pointer mt-0.5"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
