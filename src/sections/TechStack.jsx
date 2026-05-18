import { skills, software, certification } from "../constants";

export default function TechStack() {
  return (
    <section id="skills" className="relative section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="paper-card relative px-5 md:px-12 py-10 md:py-16">
          <div aria-hidden className="absolute left-0 top-0 bottom-0 w-3 md:w-4 bg-[var(--green-deep)]" />
          <div aria-hidden className="absolute left-3 md:left-4 top-0 bottom-0 w-px bg-black/20" />

          <div className="grid md:grid-cols-12 gap-10 pl-3 md:pl-6">

            {/* Left: Skills tape strips + Certification */}
            <div className="md:col-span-7 relative">
              <div className="flex items-center gap-3 mb-6">
                <h2 className="marker-oval blue tilt-l-sm">Skills</h2>
                <span className="font-script text-2xl text-[var(--red)] -rotate-3">what I do best</span>
              </div>

              <div className="flex flex-wrap gap-3 md:gap-4 mb-12">
                {skills.map((s, i) => (
                  <span
                    key={s.label}
                    className={`tape ${s.color} ${i % 2 === 0 ? "tilt-l-sm" : "tilt-r-sm"}`}
                  >
                    {s.label}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 mb-4">
                <h2 className="marker-oval yellow tilt-r-sm">Certification</h2>
              </div>
              <div className="paper-card paper-card-warm px-5 py-5 tilt-l-sm relative">
                <p className="font-display text-sm md:text-base text-[var(--red)] leading-tight">
                  {certification.title}
                </p>
                <p className="font-hand text-base text-[var(--ink-soft)] mt-2 leading-snug">
                  {certification.body}
                </p>
                <p className="font-hand text-sm text-[var(--ink-soft)] mt-2 opacity-80">
                  Selected for exhibition by <span className="font-display text-xs uppercase">{certification.exhibitor}</span>
                </p>
                <span aria-hidden className="absolute -top-3 -right-3 pushpin" />
              </div>
            </div>

            {/* Right: Software tiles */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3 mb-6">
                <h2 className="marker-oval green tilt-l-sm">Softwares</h2>
              </div>
              <div className="grid grid-cols-4 gap-3 md:gap-4">
                {software.map((s) => (
                  <div key={s.abbr} className="flex flex-col items-center gap-1.5">
                    <div className="app-tile">{s.abbr}</div>
                    <span className="font-hand text-xs text-[var(--ink-soft)] text-center">{s.name}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 zine-bubble dark tilt-r-sm max-w-xs">
                always learning new tools ✶
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
