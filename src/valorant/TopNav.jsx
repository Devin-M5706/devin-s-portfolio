import { useEffect, useState } from "react";
import { profile, socials } from "../constants";
import { jukebox } from "./jukebox";
import { MailIcon, GearIcon, SpeakerIcon } from "./icons";

export const TABS = ["HOME", "RESUME", "PROJECTS", "SKILLS", "ABOUT", "CONTACT"];

// Valorant screen names for the big centered title
const TITLES = {
  HOME: "PLAY",
  RESUME: "CAREER",
  PROJECTS: "COLLECTION",
  SKILLS: "AGENTS",
  ABOUT: "IDENTITY",
  CONTACT: "SOCIAL",
};

export default function TopNav({ active, onSelect }) {
  const github = socials.find((s) => s.name === "GitHub");
  const [playing, setPlaying] = useState(jukebox.isPlaying());
  useEffect(() => jukebox.subscribe(setPlaying), []);

  return (
    <header className="relative z-30 flex items-center h-14 shrink-0 px-4 md:px-6 border-b border-[var(--val-line)] bg-[color-mix(in_srgb,var(--val-bg)_82%,transparent)] backdrop-blur-md">
      {/* Left: back breadcrumb + tabs */}
      <div className="flex items-center gap-4 md:gap-6 flex-1 min-w-0">
        <button
          onClick={() => onSelect("HOME")}
          className="flex items-center gap-2 shrink-0 cursor-pointer font-cond font-semibold uppercase tracking-[0.2em] text-xs text-[var(--val-off)]"
        >
          <span className="text-[var(--val-gray)] text-base leading-none">‹</span>
          <span className="hidden sm:inline text-[var(--val-gray)]">Back</span>
          <span className="text-[var(--val-red)]">//</span>
          <span>DEV MYERS</span>
        </button>
        <nav className="flex items-center self-stretch gap-4 md:gap-6 overflow-x-auto overflow-y-hidden val-scroll">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => onSelect(tab)}
              className={`val-tab text-[11px] md:text-xs whitespace-nowrap ${active === tab ? "active" : ""}`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Center: big screen title — PLAY links out to the interactive portfolio */}
      {active === "HOME" ? (
        <a
          href="https://devin-m5706.github.io/interactive_portfolio/"
          target="_blank"
          rel="noreferrer"
          title="Open the interactive portfolio"
          className="hidden min-[1360px]:block absolute left-1/2 -translate-x-1/2 font-display text-2xl tracking-[0.18em] text-[var(--val-red)] select-none cursor-pointer transition-all duration-200 hover:scale-110 hover:tracking-[0.24em] hover:brightness-125 hover:drop-shadow-[0_0_12px_rgba(255,70,85,0.6)]"
        >
          {TITLES[active]}
        </a>
      ) : (
        <h1 className="hidden min-[1360px]:block absolute left-1/2 -translate-x-1/2 font-display text-2xl tracking-[0.18em] text-[var(--val-off)] pointer-events-none select-none">
          {TITLES[active]}
        </h1>
      )}

      {/* Right: currency-style stats + icons */}
      <div className="hidden lg:flex items-center gap-4 flex-1 justify-end shrink-0">
        <span className="flex items-center gap-1.5 font-cond text-xs tracking-[0.12em] text-[var(--val-gray)]">
          <span className="text-[var(--val-red)]">◆</span> 4X HACK WINNER
        </span>
        <span className="flex items-center gap-1.5 font-cond text-xs tracking-[0.12em] text-[var(--val-gray)]">
          <span className="text-[var(--val-gold)]">✦</span> 500K+ VIEWS
        </span>
        {playing && (
          <button
            onClick={() => jukebox.toggle().catch(() => {})}
            title="Mute — Zedd, 'Clarity' ft. Foxes"
            className="flex items-center gap-1.5 font-cond text-[10px] tracking-[0.15em] uppercase text-[var(--val-teal)] hover:text-[var(--val-off)] transition-colors cursor-pointer"
          >
            <SpeakerIcon size={12} /> Clarity
          </button>
        )}
        <span className="w-px h-5 bg-[var(--val-line)]" />
        <a
          href={`mailto:${profile.email}`}
          title="Email"
          className="text-[var(--val-gray)] hover:text-[var(--val-off)] transition-colors leading-none"
        >
          <MailIcon />
        </a>
        <a
          href={github?.url}
          target="_blank"
          rel="noreferrer"
          title="GitHub"
          className="text-[var(--val-gray)] hover:text-[var(--val-off)] hover:rotate-45 transition-all duration-300 leading-none"
        >
          <GearIcon />
        </a>
      </div>
    </header>
  );
}
