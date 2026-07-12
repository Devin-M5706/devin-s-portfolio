import TabShell from "./TabShell";
import { aboutMe, profile } from "../constants";

const HOBBY_ACCENT = {
  cyan: "var(--val-teal)",
  yellow: "var(--val-gold)",
  red: "var(--val-red)",
  green: "var(--val-off)",
};

export default function AboutTabClassic() {
  return (
    <TabShell kicker="Identity" title="ABOUT ME" num="05">
      <div className="grid lg:grid-cols-[minmax(0,380px)_1fr] gap-6 lg:gap-10 items-start">
        {/* Photo panel — player-card energy */}
        <aside className="anim-slide-in">
          <div className="val-panel cut-both relative overflow-hidden group">
            <div className="relative">
              <img
                src={aboutMe.photo}
                alt={`${profile.fullName} — mirror fit check`}
                className="w-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
              <span className="absolute top-2 left-2 font-cond text-[10px] font-semibold tracking-[0.2em] uppercase bg-[var(--val-bg)]/85 text-[var(--val-red)] px-2 py-1 cut-tl">
                {aboutMe.photoCaption}
              </span>
              {/* corner brackets like the player card */}
              <span aria-hidden className="absolute top-1 left-1 w-4 h-4 border-t-2 border-l-2 border-[var(--val-off)]/60" />
              <span aria-hidden className="absolute top-1 right-1 w-4 h-4 border-t-2 border-r-2 border-[var(--val-off)]/60" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[var(--val-bg-2)] to-transparent" />
            </div>
            {/* gold name bar */}
            <div className="bg-[var(--val-gold)] py-1.5">
              <p className="text-center font-cond font-bold text-sm tracking-[0.06em] uppercase text-[#3a2c10]">
                {profile.fullName} — OFF DUTY
              </p>
            </div>
            <p className="font-cond text-[10px] tracking-[0.12em] uppercase text-[var(--val-gray)] px-3 py-2">
              {aboutMe.photoNote}
            </p>
          </div>

          {/* quick stats */}
          <div className="mt-4 space-y-2">
            {aboutMe.stats.map((s) => (
              <div key={s.label} className="flex items-baseline gap-3 border-b border-[var(--val-line)] pb-2">
                <span className="font-cond text-[10px] tracking-[0.25em] uppercase text-[var(--val-gray)] shrink-0 w-24">
                  {s.label}
                </span>
                <span className="font-cond font-semibold text-sm tracking-[0.06em] uppercase text-[var(--val-off)]/90">
                  {s.value}
                </span>
              </div>
            ))}
          </div>
        </aside>

        {/* Intro + off-duty loadout */}
        <div>
          <p className="val-kicker mb-3">// Who's behind the keyboard</p>
          <p className="text-base md:text-lg leading-relaxed text-[var(--val-off)]/85 max-w-2xl anim-fade-up">
            {aboutMe.intro}
          </p>

          <p className="val-kicker mt-8 mb-4">// Off-duty loadout</p>
          <div className="grid sm:grid-cols-2 gap-4 stagger">
            {aboutMe.hobbies.map((h) => (
              <article
                key={h.label}
                className={`val-panel cut-both relative p-5 overflow-hidden group hover:bg-[color-mix(in_srgb,var(--val-bg-3)_88%,transparent)] transition-colors ${h.wide ? "sm:col-span-2" : ""}`}
              >
                <span
                  aria-hidden
                  className="absolute right-0 top-0 bottom-0 w-1 opacity-70"
                  style={{ background: HOBBY_ACCENT[h.color] ?? "var(--val-red)" }}
                />
                <h2 className="font-display text-2xl tracking-wide group-hover:text-[var(--val-red)] transition-colors">
                  {h.label.toUpperCase()}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--val-off)]/75 mt-2">
                  {h.blurb}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </TabShell>
  );
}
