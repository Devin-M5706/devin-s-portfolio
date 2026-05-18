import { experiences, education } from "../constants";

export default function Experience() {
  return (
    <section id="experience" className="relative section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="paper-card relative px-5 md:px-12 py-10 md:py-16">
          <div aria-hidden className="absolute right-0 top-0 bottom-0 w-3 md:w-4 bg-[var(--green-deep)]" />
          <div aria-hidden className="absolute right-3 md:right-4 top-0 bottom-0 w-px bg-black/20" />

          <div className="grid md:grid-cols-12 gap-10">

            {/* Left: Experience */}
            <div className="md:col-span-7 relative">
              <div className="flex items-center gap-3 mb-8">
                <h2 className="marker-oval yellow tilt-l-sm">Experience</h2>
                <span className="font-script text-2xl text-[var(--red)] -rotate-3">↘ what I'm building</span>
              </div>

              {/* Big sticky note holding the experience list */}
              <div className="sticky-note tilt-l-sm max-w-md">
                <ul className="space-y-5">
                  {experiences.map((e, i) => (
                    <li key={i}>
                      <p className="font-display text-base md:text-lg uppercase tracking-tight text-[var(--ink)]">
                        {e.title}
                      </p>
                      <p className="font-hand text-sm text-[var(--ink-soft)] opacity-80">({e.period})</p>
                      <p className="font-hand text-sm md:text-base text-[var(--ink-soft)] mt-1 leading-snug">
                        {e.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <span aria-hidden className="absolute -top-4 left-10 text-4xl wobble doodle-star select-none">✦</span>
            </div>

            {/* Right: Education + Skills */}
            <div className="md:col-span-5 space-y-8">
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="marker-oval red tilt-r-sm">Education</h2>
                </div>
                <div className="paper-card paper-card-warm px-5 py-5 tilt-r-sm">
                  <p className="font-display text-sm md:text-base uppercase text-[var(--ink)] leading-tight">
                    {education.school}
                  </p>
                  <p className="font-hand text-sm text-[var(--ink-soft)] mt-1">({education.period})</p>
                  <p className="font-hand text-base text-[var(--ink-soft)] mt-2">{education.year}</p>
                  <p className="font-hand text-base text-[var(--ink-soft)]">{education.major}</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
