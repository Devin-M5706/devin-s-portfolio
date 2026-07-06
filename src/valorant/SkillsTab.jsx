import TabShell from "./TabShell";
import { skills, software } from "../constants";

const SKILL_ACCENT = {
  cyan: "var(--val-teal)",
  yellow: "var(--val-gold)",
  red: "var(--val-red)",
  green: "var(--val-off)",
};

export default function SkillsTab() {
  return (
    <TabShell kicker="Agents" title="SKILLS" num="03">
      {/* Skill classes — agent-select style */}
      <div className="grid sm:grid-cols-2 gap-4 stagger">
        {skills.map((s) => (
          <article
            key={s.label}
            className="val-panel cut-both relative p-5 md:p-6 overflow-hidden group hover:bg-[color-mix(in_srgb,var(--val-bg-3)_88%,transparent)] transition-colors"
          >
            <span
              aria-hidden
              className="absolute right-0 top-0 bottom-0 w-1 opacity-70"
              style={{ background: SKILL_ACCENT[s.color] ?? "var(--val-red)" }}
            />
            <p className="val-kicker mb-2">// Class</p>
            <h2 className="font-display text-2xl md:text-3xl tracking-wide group-hover:text-[var(--val-red)] transition-colors">
              {s.label.toUpperCase()}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--val-off)]/75 mt-3">
              {s.blurb}
            </p>
          </article>
        ))}
      </div>

      {/* Languages — loadout tiles */}
      <div className="mt-10">
        <p className="val-kicker mb-4">// Loadout — Languages</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 stagger">
          {software.map((s) => (
            <div
              key={s.name}
              className="val-panel cut-tl p-4 text-center group hover:border-[var(--val-red)] transition-colors cursor-default"
            >
              <p className="font-display text-2xl md:text-3xl text-[var(--val-off)] group-hover:text-[var(--val-red)] transition-colors">
                {s.abbr}
              </p>
              <p className="font-cond text-[11px] tracking-[0.2em] uppercase text-[var(--val-gray)] mt-1">
                {s.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </TabShell>
  );
}
