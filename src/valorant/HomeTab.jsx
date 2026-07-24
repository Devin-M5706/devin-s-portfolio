import { useEffect, useRef, useState } from "react";
import { profile, projects, socials } from "../constants";
import { answerQuestion } from "./partyBot";
import { jukebox } from "./jukebox";
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  SpeakerIcon,
  ChevronDownIcon,
  ArrowUpRightIcon,
  CrosshairIcon,
} from "./icons";

// Party slots flanking the player card — each links to a tab.
// Inner slots are taller than outer ones, like the real PLAY screen.
const LEFT_SLOTS = [
  { label: "RESUME", tab: "RESUME", tall: false },
  { label: "PROJECTS", tab: "PROJECTS", tall: true },
];
const RIGHT_SLOTS = [
  { label: "SKILLS", tab: "SKILLS", tall: true },
  { label: "CONTACT", tab: "CONTACT", tall: false },
];

// Event-pass milestones from career history
const PASS_NODES = [
  { year: "2022", label: "FRC FOUNDER", done: true },
  { year: "2024", label: "HAOV", done: true },
  { year: "2025", label: "PRINCETON 🏆", done: true },
  { year: "2026", label: "4X WINNER", done: true },
  { year: "2028", label: "GRAD", done: false },
];

function PartySlot({ slot, onSelect, delay }) {
  return (
    <button
      onClick={() => onSelect(slot.tab)}
      className={`anim-fade-up hidden sm:flex flex-col items-center justify-center gap-1.5 w-24 md:w-40 lg:w-48 lg:max-h-[calc(100dvh-var(--lobby-chrome)+87px)] ${
        slot.tall ? "h-56 md:h-72" : "h-44 md:h-60"
      } border border-[rgba(236,232,225,0.22)] bg-[rgba(10,18,26,0.25)] hover:bg-[rgba(236,232,225,0.05)] hover:border-[rgba(236,232,225,0.45)] transition-all duration-200 group cursor-pointer`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="font-cond font-light text-2xl md:text-[28px] text-[var(--val-off)]/70 group-hover:text-[var(--val-red)] transition-colors leading-none select-none">
        +
      </span>
      <span className="font-cond text-[10px] tracking-[0.3em] uppercase text-[var(--val-off)]/0 group-hover:text-[var(--val-off)]/80 transition-all duration-200 translate-y-1 group-hover:translate-y-0">
        {slot.label}
      </span>
    </button>
  );
}

// Recruiter-bait ticker — broadcast-style strip of career highlights
const TICKER_ITEMS = [
  "4X HACKATHON WINNER — UCLA · PRINCETON · PENN STATE · MICHIGAN STATE",
  "500K+ IMPRESSIONS + A REPLY FROM YANN LECUN",
  "TOP 10 NORTH AMERICA — GOOGLE SOLUTION CHALLENGE → GOOGLE ENGINEER MENTORSHIP",
  "TOURED RIOT GAMES HQ + RIOT NOIR DEV PANEL",
  "FEATURED BY PENN STATE NEWS + COLLEGE OF ENGINEERING",
  "YHACK BUILD → REAL COMPANY WITH ORIGIN FOUNDATION",
  "NYC TECH WEEK — A16Z SPEEDRUN KICKOFF",
  "DATADOG DASH — FULL CIRCLE AFTER CERTIFYING ON THEIR STACK",
  "NOW BUILDING IN UE5 — PATCHES' POSTMATES",
];

function HighlightTicker({ onSelect }) {
  return (
    <button
      onClick={() => onSelect("RESUME")}
      title="View career highlights"
      className="ticker-pause relative z-20 w-full h-9 shrink-0 flex items-center overflow-hidden border-b border-[var(--val-line)] bg-[rgba(255,70,85,0.09)] cursor-pointer"
    >
      <span className="relative z-10 h-full shrink-0 flex items-center gap-1.5 px-3 bg-[var(--val-red)] font-cond font-bold text-[11px] tracking-[0.22em] uppercase text-[var(--val-bg)]">
        ◆ Highlights
      </span>
      <div className="ticker-track flex items-center whitespace-nowrap">
        {[0, 1].map((dup) => (
          <span key={dup} className="flex items-center">
            {TICKER_ITEMS.map((item) => (
              <span
                key={item}
                className="flex items-center font-cond font-semibold text-xs tracking-[0.18em] text-[var(--val-gold)]"
              >
                <span className="mx-6 text-[var(--val-red)] text-[8px]">◆</span>
                {item}
              </span>
            ))}
          </span>
        ))}
      </div>
      <span
        aria-hidden
        className="absolute right-0 inset-y-0 w-16 bg-gradient-to-l from-[var(--val-bg)] to-transparent"
      />
    </button>
  );
}

function RailRow({ tile, label, status, online, href, onClick, delay, dim }) {
  const Tag = href ? "a" : "button";
  return (
    <Tag
      {...(href ? { href, target: href.startsWith("http") ? "_blank" : undefined, rel: "noreferrer" } : { onClick })}
      title={label}
      className={`anim-slide-right relative flex items-center gap-3 w-full shrink-0 border transition-all duration-200 cursor-pointer overflow-hidden
        ${dim ? "border-[var(--val-line)]/60 bg-[rgba(236,232,225,0.03)]" : "border-[var(--val-line)] bg-[var(--val-bg-2)]"}
        hover:border-[var(--val-red)] hover:bg-[rgba(255,70,85,0.08)] hover:translate-x-[-3px]`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="w-11 h-11 shrink-0 flex items-center justify-center overflow-hidden">
        {tile}
      </span>
      {/* label + status — revealed when the rail expands */}
      <span className="min-w-0 whitespace-nowrap opacity-0 -translate-x-2 group-hover/rail:opacity-100 group-hover/rail:translate-x-0 transition-all duration-300">
        <span className={`block font-cond font-bold text-xs tracking-[0.15em] uppercase ${dim ? "text-[var(--val-gray)]" : "text-[var(--val-off)]"}`}>
          {label}
        </span>
        <span className="flex items-center gap-1.5 font-cond text-[10px] tracking-[0.1em] uppercase text-[var(--val-gray)]">
          {online && <span className="w-1.5 h-1.5 rounded-full bg-[var(--val-teal)] anim-pulse-dot" />}
          {status}
        </span>
      </span>
    </Tag>
  );
}

function PartyRail({ onSelect }) {
  const github = socials.find((s) => s.name === "GitHub");
  const linkedin = socials.find((s) => s.name === "LinkedIn");
  let delay = 0;
  const next = () => (delay += 60);

  return (
    <aside className="group/rail absolute inset-y-0 right-0 z-30 hidden lg:flex flex-col gap-2 py-3 px-2 w-16 hover:w-72 transition-[width] duration-300 ease-out border-l border-[var(--val-line)] bg-[rgba(8,14,20,0.55)] hover:bg-[rgba(8,14,20,0.94)] backdrop-blur-sm overflow-y-auto overflow-x-hidden val-scroll">
      <span className="font-cond text-[9px] tracking-[0.2em] text-[var(--val-gray)] uppercase self-center group-hover/rail:self-start group-hover/rail:pl-1 transition-all">
        Party
      </span>
      <RailRow
        tile={<span className="text-[var(--val-off)]"><GitHubIcon size={17} /></span>}
        label="GitHub"
        status={`${github?.handle} · online`}
        online
        href={github?.url}
        delay={next()}
      />
      <RailRow
        tile={<span className="text-[var(--val-off)]"><LinkedInIcon size={16} /></span>}
        label="LinkedIn"
        status="1,900+ followers · online"
        online
        href={linkedin?.url}
        delay={next()}
      />
      <RailRow
        tile={<span className="text-[var(--val-off)]"><MailIcon size={16} /></span>}
        label="Email"
        status="DMs open"
        online
        href={`mailto:${profile.email}`}
        delay={next()}
      />
      <span className="w-8 h-px bg-[var(--val-line)] my-1 self-center group-hover/rail:w-full transition-all" />
      {projects.map((p) => {
        const img = p.image ?? p.images?.top;
        return (
          <RailRow
            key={p.title}
            tile={
              img ? (
                <img src={img} alt={p.title} className="w-11 h-11 object-cover" />
              ) : (
                <span className="font-display text-sm text-[var(--val-off)]/40 tracking-widest">
                  {p.title.slice(0, 2).toUpperCase()}
                </span>
              )
            }
            label={p.title}
            status="in lobby"
            online
            onClick={() => onSelect("PROJECTS")}
            delay={next()}
          />
        );
      })}
      {Array.from({ length: 2 }).map((_, i) => (
        <RailRow
          key={i}
          tile={<span className="text-[var(--val-gray)]/50"><ChevronDownIcon /></span>}
          label="Slot open"
          status="invite yourself →"
          onClick={() => onSelect("CONTACT")}
          delay={next()}
          dim
        />
      ))}
    </aside>
  );
}

function PartyChat() {
  const [messages, setMessages] = useState([
    { from: "DEV", text: "o7 — welcome to the lobby. Ask me anything: projects, hackathon wins, skills, resume, contact…" },
    { from: "DEV", text: "psst — that red PLAY up top isn't just a title. click it and see 👀" },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [focused, setFocused] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  // The log only shows while the visitor is engaged with the chat: input
  // focused, a question half-typed, or a reply on the way.
  const open = focused || input.trim().length > 0 || busy;

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy, open]);

  const send = async (e) => {
    e.preventDefault();
    const q = input.trim();
    if (!q || busy) return;
    inputRef.current?.focus(); // keep the log open while the reply arrives
    setInput("");
    const history = [...messages, { from: "YOU", text: q }];
    setMessages(history);
    setBusy(true);
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.map((m) => ({
            role: m.from === "DEV" ? "assistant" : "user",
            content: m.text,
          })),
        }),
      });
      if (!r.ok) throw new Error("chat api unavailable");
      const { reply } = await r.json();
      setMessages((m) => [...m, { from: "DEV", text: reply || answerQuestion(q) }]);
    } catch {
      // No API (local dev / missing key / error) — fall back to the keyword bot.
      setMessages((m) => [...m, { from: "DEV", text: answerQuestion(q) }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative z-20 mx-3 mb-3 lg:absolute lg:left-4 lg:bottom-3 lg:mx-0 lg:mb-0 lg:w-[520px]">
      {open && (
        <div
          ref={listRef}
          className="val-chat-log anim-chat-open stagger max-h-48 md:max-h-56 overflow-y-auto val-scroll space-y-2 mb-2 px-3.5 py-2.5"
        >
          {messages.map((m, i) => (
            <p key={i} className="font-cond text-xs md:text-sm leading-relaxed text-[var(--val-off)]/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
              <span className={`font-semibold ${m.from === "DEV" ? "text-[var(--val-gold)]" : "text-[var(--val-teal)]"}`}>
                [{m.from}]:
              </span>{" "}
              {m.text}
            </p>
          ))}
          {busy && (
            <p className="font-cond text-xs md:text-sm text-[var(--val-gray)] anim-pulse-dot">
              <span className="font-semibold text-[var(--val-gold)]">[DEV]:</span> typing…
            </p>
          )}
        </div>
      )}
      <form
        onSubmit={send}
        className="val-chat-bar flex items-center gap-2.5 pl-4 pr-3 py-2.5"
      >
        <span className="font-cond text-sm text-[#9db4cc] shrink-0">
          Party:
        </span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Ask about my projects, skills, resume…"
          aria-label="Party chat — ask a question"
          className="flex-1 min-w-0 bg-transparent outline-none font-cond text-sm text-[var(--val-off)] placeholder:text-[#9db4cc]/45"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="shrink-0 text-[#c3d4e6] hover:text-white transition-colors cursor-pointer"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.4">
            <circle cx="12" cy="12" r="10.2" />
            <path d="M3.6 12c2.4-3.6 5.2-5.4 8.4-5.4s6 1.8 8.4 5.4c-2.4 3.6-5.2 5.4-8.4 5.4S6 15.6 3.6 12Z" />
            <circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none" />
          </svg>
        </button>
      </form>
    </div>
  );
}

function PlayerCard({ onSelect }) {
  const [muted, setMuted] = useState(!jukebox.isPlaying());
  const [noTrack, setNoTrack] = useState(false);
  const [loading, setLoading] = useState(false);

  // The jukebox singleton keeps playing across tab switches; just mirror its state.
  useEffect(() => jukebox.subscribe((playing) => setMuted(!playing)), []);

  const toggleMute = async () => {
    try {
      setLoading(true);
      await jukebox.toggle();
    } catch {
      setNoTrack(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex flex-col items-center anim-fade-up shrink-0" style={{ animationDelay: "60ms" }}>
      {/* Rank row: gold chevrons, progress bar, level diamond, activity icon */}
      <div className="relative w-48 md:w-64 lg:w-full h-7 mb-[3px]">
        <span
          aria-hidden
          className="absolute left-0.5 top-0 font-cond font-bold text-[var(--val-gold)] text-sm leading-none tracking-[-0.2em] select-none"
        >
          ︽
        </span>
        <span aria-hidden className="absolute right-0.5 top-1 flex items-end gap-[2px]">
          <span className="w-[3px] h-[5px] bg-[var(--val-teal)]" />
          <span className="w-[3px] h-[8px] bg-[var(--val-teal)]" />
          <span className="w-[3px] h-[11px] bg-[var(--val-teal)]/50" />
        </span>
        {/* progress bar */}
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--val-off)]/90" />
        {/* level diamond overlapping the bar */}
        <span className="absolute left-1/2 -translate-x-1/2 bottom-[-11px] z-10 flex items-center">
          <span aria-hidden className="w-6 h-[2px] bg-[var(--val-off)]/60 mr-[3px]" />
          <span className="w-[26px] h-[26px] rotate-45 bg-[var(--val-bg)] border border-[var(--val-off)]/70 flex items-center justify-center">
            <span className="-rotate-45 font-cond font-semibold text-[10px] text-[var(--val-off)] tracking-tight">
              ’28
            </span>
          </span>
          <span aria-hidden className="w-6 h-[2px] bg-[var(--val-off)]/60 ml-[3px]" />
        </span>
      </div>

      {/* Card body with angular clipped bottom — tall like the real player cards.
          Clicking it opens the IDENTITY (about me) screen. */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect?.("ABOUT")}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onSelect?.("ABOUT")}
        title="View identity"
        className="relative w-48 md:w-64 h-[360px] md:h-[480px] lg:w-auto lg:aspect-[8/15] lg:h-[clamp(160px,calc(100dvh-var(--lobby-chrome)),480px)] cursor-pointer group/card"
        style={{
          clipPath:
            "polygon(0 0, 100% 0, 100% calc(100% - 56px), calc(100% - 40px) 100%, 40px 100%, 0 calc(100% - 56px))",
        }}
      >
        <img
          src="/images/player-card.gif"
          alt="Devin Myers"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* dark gradient so READY / rank text stay legible over light art */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-[var(--val-bg)]/90 via-[var(--val-bg)]/45 to-transparent"
        />
        {/* READY */}
        <p className="absolute bottom-[40%] inset-x-0 text-center font-cond text-[10px] tracking-[0.35em] uppercase text-[var(--val-off)]">
          <span className="inline-block bg-[var(--val-bg)]/65 px-3 py-0.5">Ready</span>
        </p>
        {/* gold name bar */}
        <div className="absolute bottom-[33%] inset-x-0 bg-[var(--val-gold)] py-1.5">
          <p className="text-center font-cond font-bold text-sm md:text-base tracking-[0.06em] uppercase text-[#3a2c10]">
            {profile.fullName}
          </p>
        </div>
        {/* rank subtitle */}
        <p className="absolute bottom-[28%] inset-x-0 text-center font-cond text-[10px] tracking-[0.18em] uppercase text-[var(--val-off)]/90">
          <span className="inline-block bg-[var(--val-bg)]/65 px-3 py-0.5">CmpEn // Penn State</span>
        </p>
        {/* dim the extended lower section slightly, like the ref */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[26%] bg-[var(--val-bg)]/35" />
        {/* white side chevrons along the bottom cuts */}
        <span
          aria-hidden
          className="absolute bottom-[64px] left-[6px] w-12 h-[10px] bg-[var(--val-off)]"
          style={{ transform: "rotate(50deg)", transformOrigin: "left bottom" }}
        />
        <span
          aria-hidden
          className="absolute bottom-[64px] right-[6px] w-12 h-[10px] bg-[var(--val-off)]"
          style={{ transform: "rotate(-50deg)", transformOrigin: "right bottom" }}
        />
        {/* corner brackets */}
        <span aria-hidden className="absolute top-1 left-1 w-4 h-4 border-t-2 border-l-2 border-[var(--val-off)]/60" />
        <span aria-hidden className="absolute top-1 right-1 w-4 h-4 border-t-2 border-r-2 border-[var(--val-off)]/60" />
        {/* hover hint — the card opens the IDENTITY screen */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[var(--val-bg)]/40 opacity-0 group-hover/card:opacity-100 transition-opacity duration-200 flex items-center justify-center"
        >
          <span className="font-cond font-semibold text-[11px] tracking-[0.3em] uppercase text-[var(--val-off)] border border-[var(--val-off)]/60 bg-[var(--val-bg)]/80 px-4 py-2">
            View identity ›
          </span>
        </div>
      </div>

      {/* diamond ornaments below the card */}
      <div className="flex flex-col items-center -mt-1 gap-1.5">
        <span className="w-5 h-5 rotate-45 border border-[var(--val-off)]/35 bg-[rgba(10,18,26,0.5)] flex items-center justify-center">
          <span className="w-1.5 h-1.5 bg-[var(--val-off)]/40" />
        </span>
        <button
          onClick={toggleMute}
          title={muted ? "Unmute — Zedd, 'Clarity' ft. Foxes" : "Mute"}
          className={`w-7 h-7 rotate-45 border bg-[rgba(10,18,26,0.6)] flex items-center justify-center cursor-pointer transition-colors ${
            muted ? "border-[var(--val-off)]/25 hover:border-[var(--val-off)]/60" : "border-[var(--val-red)]"
          }`}
        >
          <span className={`-rotate-45 leading-none ${muted ? "text-[var(--val-gray)]" : "text-[var(--val-teal)]"}`}>
            <SpeakerIcon size={11} muted={muted} />
          </span>
        </button>
        {loading && (
          <p className="font-cond text-[9px] tracking-[0.2em] uppercase text-[var(--val-gray)] anim-pulse-dot">
            loading…
          </p>
        )}
        {!muted && (
          <p className="font-cond text-[9px] tracking-[0.2em] uppercase text-[var(--val-teal)] anim-fade-up whitespace-nowrap">
            ♪ Now playing: Zedd — Clarity ft. Foxes
          </p>
        )}
        {noTrack && (
          <p className="font-cond text-[9px] tracking-[0.15em] uppercase text-[var(--val-gray)]">
            no track — add /audio/clarity.mp3
          </p>
        )}
      </div>
    </div>
  );
}

export default function HomeTab({ onSelect }) {
  const github = socials.find((s) => s.name === "GitHub");
  const linkedin = socials.find((s) => s.name === "LinkedIn");

  return (
    // Phones/tablets scroll the lobby vertically; on desktop everything fits, so it
    // still reads as a fixed game screen.
    <div className="relative h-full overflow-y-auto overflow-x-hidden val-scroll">
      <div className="relative min-h-full flex">
        {/* Background: blurred-map teal like the PLAY screen — stretches with content */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 50% 115%, #17434e 0%, #0f2b37 45%, #0c1b26 100%)",
          }}
        />
        {/* Light beam behind the player card */}
        <div
          aria-hidden
          className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[340px] max-w-full"
          style={{
            background:
              "linear-gradient(180deg, rgba(236,232,225,0.10) 0%, rgba(236,232,225,0.03) 40%, transparent 100%)",
            clipPath: "polygon(30% 0, 70% 0, 100% 100%, 0 100%)",
          }}
        />
        <div aria-hidden className="absolute inset-0 val-hatch opacity-60" />

        <div className="relative z-10 flex-1 min-w-0 flex flex-col lg:pr-16">
          <HighlightTicker onSelect={onSelect} />

          {/* Event pass banner */}
          <div className="lobby-pass mx-auto w-full max-w-lg px-4 mt-4 md:mt-5 anim-fade-up">
            <div className="relative border border-[var(--val-off)]/25 bg-[linear-gradient(90deg,rgba(189,57,68,0.35),rgba(15,25,35,0.75)_35%,rgba(15,25,35,0.75)_65%,rgba(189,57,68,0.35))]">
              <p className="text-center font-display text-sm md:text-base tracking-[0.14em] text-[var(--val-gold)] py-2 px-3">
                PENN STATE CMPEN — CLASS OF ’28 PASS
              </p>
            </div>
            {/* progress nodes — labels appear from sm up, years always */}
            <div className="flex items-center justify-between px-2 -mt-[1px]">
              {PASS_NODES.map((n) => (
                <div key={n.year} className="flex flex-col items-center gap-1 pt-1.5">
                  <span
                    className={`w-4 h-4 rotate-45 border flex items-center justify-center text-[8px] ${
                      n.done
                        ? "bg-[var(--val-teal)]/90 border-[var(--val-teal)] text-[var(--val-bg)]"
                        : "bg-[var(--val-bg)] border-[var(--val-line)] text-[var(--val-gray)]"
                    }`}
                  >
                    <span className="-rotate-45 font-bold">{n.done ? "✓" : ""}</span>
                  </span>
                  <span className="font-cond text-[9px] tracking-[0.15em] text-[var(--val-gray)] whitespace-nowrap">
                    {n.year}
                    <span className="hidden sm:inline"> · {n.label}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Main row: queue info + party slots + player card */}
          <div className="flex-1 lg:min-h-0 relative flex items-center justify-center gap-3 md:gap-5 px-4 py-4 lg:py-0">
            {/* Left queue info */}
            <div className="absolute left-5 md:left-9 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-5 anim-slide-in">
              <div>
                <p className="font-cond text-[10px] tracking-[0.3em] uppercase text-[var(--val-gray)] mb-1">
                  Queue
                </p>
                <p className="font-cond font-bold text-xl tracking-[0.1em] uppercase flex items-center gap-2">
                  Open to work
                  <span className="w-2 h-2 rounded-full bg-[var(--val-teal)] anim-pulse-dot" />
                </p>
              </div>
              <div>
                <p className="font-cond text-[10px] tracking-[0.3em] uppercase text-[var(--val-gray)] mb-1">
                  Party code
                </p>
                <a
                  href={github?.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-cond font-semibold text-sm tracking-[0.12em] uppercase hover:text-[var(--val-red)] transition-colors"
                >
                  {github?.handle} <ArrowUpRightIcon />
                </a>
              </div>
              <div>
                <p className="font-cond text-[10px] tracking-[0.3em] uppercase text-[var(--val-gray)] mb-1">
                  Party open
                </p>
                <a
                  href={linkedin?.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-cond font-semibold text-sm tracking-[0.12em] uppercase hover:text-[var(--val-red)] transition-colors"
                >
                  {linkedin?.handle} <ArrowUpRightIcon />
                </a>
              </div>
            </div>

            {LEFT_SLOTS.map((s, i) => (
              <PartySlot key={s.label} slot={s} onSelect={onSelect} delay={120 + i * 80} />
            ))}

            <PlayerCard onSelect={onSelect} />

            {RIGHT_SLOTS.map((s, i) => (
              <PartySlot key={s.label} slot={s} onSelect={onSelect} delay={280 + i * 80} />
            ))}
          </div>

          {/* Bottom action buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 px-4 pb-4 lg:pb-14 anim-fade-up" style={{ animationDelay: "360ms" }}>
            <button
              onClick={() => onSelect("SKILLS")}
              className="val-btn val-btn-ghost text-xs md:text-sm bg-[rgba(236,232,225,0.06)]"
            >
              Practice <CrosshairIcon />
            </button>
            <a
              href="https://devin-m5706.github.io/interactive_portfolio/"
              target="_blank"
              rel="noreferrer"
              title="Open the interactive portfolio"
              className="relative font-cond font-bold uppercase tracking-[0.2em] text-base md:text-lg bg-[var(--val-red)] text-[var(--val-off)] px-12 md:px-16 py-3 border-4 border-[var(--val-bg)] outline outline-1 outline-[var(--val-off)] hover:brightness-110 transition-all cursor-pointer"
            >
              Start
            </a>
            <button
              onClick={() => onSelect("CONTACT")}
              className="val-btn val-btn-ghost text-xs md:text-sm opacity-80"
            >
              Leave party
            </button>
          </div>

          {/* Interactive party chat — in-flow on small screens, overlay on desktop */}
          <PartyChat />
        </div>

        {/* Right friends rail — expands on hover like the in-game social panel */}
        <PartyRail onSelect={onSelect} />
      </div>
    </div>
  );
}
