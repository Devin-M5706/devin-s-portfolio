import { projects } from "../constants";

const swatchByColor = {
  yellow: "from-[var(--yellow)] to-[var(--yellow-deep)]",
  red: "from-[var(--red)] to-[var(--red-deep)]",
  blue: "from-[var(--blue)] to-[var(--blue-bright)]",
  green: "from-[var(--green-bright)] to-[var(--green-deep)]",
  cyan: "from-[#6fb5ff] to-[#2b6bbf]",
};

export default function ShowcaseSection() {
  return (
    <section id="work" className="relative section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-8 md:mb-12 padding-x">
          <h2 className="marker-oval yellow tilt-l-sm">Selected Work</h2>
          <span className="font-script text-2xl md:text-3xl text-[var(--paper)] -rotate-2">my favorites ✿</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 md:gap-x-10 gap-y-14 md:gap-y-20 padding-x">
          {projects.map((p, i) => {
            const tilt = i % 3 === 0 ? "tilt-l" : i % 3 === 1 ? "tilt-r-sm" : "tilt-l-sm";
            return (
              <a
                key={p.title}
                href="#contact"
                className={`group polaroid ${tilt} block hover:!rotate-0 transition-transform duration-300`}
              >
                {i % 2 === 0 ? (
                  <span aria-hidden className="absolute -top-3 left-6 paperclip" />
                ) : (
                  <span aria-hidden className="absolute -top-2 -right-2 pushpin" />
                )}

                <div className="aspect-[4/5] relative overflow-hidden">
                  {p.images ? (
                    <>
                      <div className={`absolute inset-0 bg-gradient-to-br ${swatchByColor[p.color] || swatchByColor.yellow}`} aria-hidden />
                      <div className="absolute inset-0 flex flex-col">
                        <div className="flex-1 relative overflow-hidden">
                          <img
                            src={p.images.top}
                            alt={`${p.title} — top`}
                            className="absolute inset-0 w-full h-full object-cover"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          />
                        </div>
                        <div className="h-px bg-[var(--ink)]/40" aria-hidden />
                        <div className="flex-1 relative overflow-hidden">
                          <img
                            src={p.images.bottom}
                            alt={`${p.title} — bottom`}
                            className="absolute inset-0 w-full h-full object-cover"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          />
                        </div>
                      </div>
                      <div className="absolute inset-0 halftone opacity-20 mix-blend-multiply pointer-events-none" aria-hidden />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4 flex flex-col items-center text-center">
                        <span className="font-display text-2xl md:text-3xl text-white leading-tight drop-shadow-[2px_2px_0_rgba(0,0,0,0.6)]">{p.title}</span>
                        <span className="font-hand text-base text-white/90 mt-1">{p.type}</span>
                      </div>
                    </>
                  ) : p.image ? (
                    <>
                      <div className={`absolute inset-0 bg-gradient-to-br ${swatchByColor[p.color] || swatchByColor.yellow}`} aria-hidden />
                      <img
                        src={p.image}
                        alt={p.title}
                        className={`absolute inset-0 w-full h-full ${p.imageFit === "contain" ? "object-contain" : "object-cover"}`}
                        style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined}
                      />
                      <div className="absolute inset-0 halftone opacity-25 mix-blend-multiply" aria-hidden />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4 flex flex-col items-center text-center">
                        <span className="font-display text-2xl md:text-3xl text-white leading-tight drop-shadow-[2px_2px_0_rgba(0,0,0,0.6)]">{p.title}</span>
                        <span className="font-hand text-base text-white/90 mt-1">{p.type}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className={`absolute inset-0 bg-gradient-to-br ${swatchByColor[p.color] || swatchByColor.yellow}`} />
                      <div className="absolute inset-0 halftone opacity-40" aria-hidden />
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                        <span className="font-display text-2xl md:text-3xl text-[var(--ink)] leading-tight">{p.title}</span>
                        <span className="font-hand text-base text-[var(--ink)] opacity-80 mt-2">{p.type}</span>
                      </div>
                    </>
                  )}
                  {/* zine sticker on hover */}
                  <span className="absolute bottom-3 right-3 halftone-chip text-[10px] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    view ↗
                  </span>
                </div>

                <div className="caption">{p.caption}</div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
