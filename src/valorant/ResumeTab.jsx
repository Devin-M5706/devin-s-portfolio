import TabShell from "./TabShell";
import { ArrowUpRightIcon } from "./icons";
import { experiences, leadership, education, certification, achievements } from "../constants";

const ACCENTS = {
  yellow: "var(--val-gold)",
  red: "var(--val-red)",
  blue: "var(--val-teal)",
  gold: "var(--val-gold)",
};

function EntryCard({ entry }) {
  const [role, org] = entry.title.split(" · ");
  return (
    <article className="val-panel cut-both relative overflow-hidden p-5 md:p-6 hover:bg-[color-mix(in_srgb,var(--val-bg-3)_88%,transparent)] transition-colors">
      <span
        aria-hidden
        className="absolute left-0 top-0 bottom-0 w-1"
        style={{ background: ACCENTS[entry.color] ?? "var(--val-red)" }}
      />
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 mb-3">
        <h2 className="font-cond font-bold uppercase tracking-[0.08em] text-xl md:text-2xl">
          {role}
          {org && <span className="text-[var(--val-red)]"> · {org}</span>}
        </h2>
        <span className="font-cond text-xs tracking-[0.2em] uppercase text-[var(--val-gray)]">
          {entry.period}
        </span>
      </div>
      <ul className="space-y-2 max-w-4xl">
        {entry.bullets.map((b, i) => (
          <li key={i} className="flex gap-3 text-sm md:text-[15px] leading-relaxed text-[var(--val-off)]/80">
            <span aria-hidden className="val-tick mt-2 shrink-0" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function ResumeTab() {
  return (
    <TabShell kicker="Career" title="MATCH HISTORY" num="01">
      {/* Career highlights — the flex reel, front and center */}
      <p className="val-kicker mb-4">// Career Highlights</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger">
        {achievements.map((a) => {
          const Card = a.url ? "a" : "article";
          return (
          <Card
            key={a.title}
            {...(a.url ? { href: a.url, target: "_blank", rel: "noreferrer" } : {})}
            className={`val-panel cut-tl overflow-hidden group hover:bg-[color-mix(in_srgb,var(--val-bg-3)_88%,transparent)] transition-colors block ${a.url ? "cursor-pointer" : ""}`}
          >
            {a.image && (
              <div className="relative h-72 overflow-hidden bg-[var(--val-bg-3)]">
                <img
                  src={a.image}
                  alt={a.title}
                  className={`absolute inset-0 w-full h-full ${a.imageFit === "contain" ? "object-contain" : "object-cover"} opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-300`}
                />
                <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[var(--val-bg-2)] to-transparent" />
              </div>
            )}
            <div className="p-4 md:p-5">
              <h3 className="font-cond font-bold uppercase tracking-[0.08em] text-base text-[var(--val-gold)] mb-2">
                {a.title}
                {a.url && (
                  <span className="inline-block ml-2 align-[-1px] text-[var(--val-gray)] group-hover:text-[var(--val-red)] transition-colors">
                    <ArrowUpRightIcon />
                  </span>
                )}
              </h3>
              <p className="text-[13px] leading-relaxed text-[var(--val-off)]/75">{a.detail}</p>
            </div>
          </Card>
          );
        })}
      </div>

      {/* Experience */}
      <p className="val-kicker mt-10 mb-4">// Experience</p>
      <div className="space-y-4 stagger">
        {experiences.map((exp) => (
          <EntryCard key={exp.title} entry={exp} />
        ))}
      </div>

      {/* Leadership */}
      <p className="val-kicker mt-10 mb-4">// Leadership</p>
      <div className="space-y-4 stagger">
        {leadership.map((entry) => (
          <EntryCard key={entry.title} entry={entry} />
        ))}
      </div>

      {/* Education + certification */}
      <div className="grid md:grid-cols-2 gap-4 mt-10">
        <section className="val-panel cut-tl p-5 md:p-6 anim-fade-up" style={{ animationDelay: "220ms" }}>
          <p className="val-kicker mb-3">// Education</p>
          <h3 className="font-cond font-bold uppercase tracking-[0.08em] text-xl">
            {education.school}
          </h3>
          <p className="font-cond text-sm tracking-[0.12em] uppercase text-[var(--val-gray)] mt-1">
            {education.year} · {education.period}
          </p>
          <p className="text-sm text-[var(--val-off)]/80 mt-3">{education.major}</p>
        </section>

        <section className="val-panel cut-br p-5 md:p-6 anim-fade-up" style={{ animationDelay: "300ms" }}>
          <p className="val-kicker mb-3">// Certification</p>
          <h3 className="font-cond font-bold uppercase tracking-[0.08em] text-xl text-[var(--val-gold)]">
            {certification.title}
          </h3>
          <p className="font-cond text-sm tracking-[0.12em] uppercase text-[var(--val-gray)] mt-1">
            {certification.exhibitor}
          </p>
          <p className="text-sm text-[var(--val-off)]/80 mt-3">{certification.body}</p>
        </section>
      </div>
    </TabShell>
  );
}
