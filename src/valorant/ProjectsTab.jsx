import TabShell from "./TabShell";
import { projects } from "../constants";
import { ArrowUpRightIcon } from "./icons";

function projectImage(p) {
  return p.image ?? p.images?.top ?? null;
}

export default function ProjectsTab() {
  return (
    <TabShell kicker="Collection" title="PROJECTS" num="02">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger">
        {projects.map((p, i) => {
          const img = projectImage(p);
          const featured = i === 0;
          return (
            <article
              key={p.title}
              className={`val-panel cut-both group overflow-hidden hover:-translate-y-1 transition-transform duration-200 ${featured ? "sm:col-span-2" : ""}`}
            >
              <div className={`relative ${featured ? "h-56" : "h-40"} bg-[var(--val-bg-3)] overflow-hidden`}>
                {img ? (
                  <img
                    src={img}
                    alt={p.title}
                    className={`absolute inset-0 w-full h-full ${p.imageFit === "contain" ? "object-contain p-3" : "object-cover"} opacity-85 group-hover:opacity-100 group-hover:scale-[1.04] transition-all duration-300`}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-4xl text-[var(--val-off)]/15 tracking-widest">
                      {p.title.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--val-bg-2)] to-transparent" />
                <span className="absolute top-2 left-2 font-cond text-[10px] font-semibold tracking-[0.2em] uppercase bg-[var(--val-bg)]/85 text-[var(--val-red)] px-2 py-1 cut-tl">
                  {p.type}
                </span>
              </div>
              <div className="p-4">
                <h2 className="font-cond font-bold uppercase tracking-[0.08em] text-lg leading-tight group-hover:text-[var(--val-red)] transition-colors">
                  {p.title}
                </h2>
                <p className="text-[13px] leading-relaxed text-[var(--val-off)]/70 mt-1.5">
                  {p.caption}
                </p>
                {(p.url || p.demo) && (
                  <div className="flex items-center gap-4 mt-3">
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-cond text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--val-gray)] hover:text-[var(--val-red)] transition-colors"
                      >
                        View repo <ArrowUpRightIcon />
                      </a>
                    )}
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="font-cond text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--val-gray)] hover:text-[var(--val-red)] transition-colors"
                      >
                        {p.demoLabel ?? "Demo"} <ArrowUpRightIcon />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </TabShell>
  );
}
