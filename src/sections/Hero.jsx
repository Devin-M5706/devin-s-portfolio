import { useEffect, useState } from "react";
import { profile, heroWords } from "../constants";

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setWordIdx((i) => (i + 1) % heroWords.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="hero" className="relative pt-28 md:pt-36 pb-12 md:pb-24 padding-x">
      <span aria-hidden className="absolute top-24 right-6 md:right-24 text-5xl md:text-6xl wobble doodle-star select-none">★</span>
      <span aria-hidden className="absolute top-44 left-8 text-3xl md:text-4xl wobble-slow doodle-star select-none">✦</span>
      <span aria-hidden className="absolute bottom-10 right-1/3 text-2xl md:text-3xl float-y doodle-star select-none">✶</span>

      <div className="max-w-6xl mx-auto">
        <div className="paper-card relative px-5 md:px-12 py-10 md:py-14 ruled">
          <div aria-hidden className="absolute left-0 top-0 bottom-0 w-3 md:w-4 bg-[var(--green-deep)]" />
          <div aria-hidden className="absolute left-3 md:left-4 top-0 bottom-0 w-px bg-black/20" />

          <div className="grid md:grid-cols-12 gap-8 md:gap-10 items-center pl-3 md:pl-6">

            <div className="md:col-span-5 relative flex justify-center md:justify-start">
              <div className="polaroid tilt-l w-[230px] md:w-[280px]">
                <div className="absolute -top-2 -left-2 pushpin" aria-hidden />
                <div className="absolute -top-3 right-6 paperclip" aria-hidden />
                <div className="aspect-[3/4] w-full bg-gradient-to-br from-[var(--green-bright)] via-[var(--yellow)] to-[var(--red)] relative overflow-hidden flex items-center justify-center">
                  <img
                    src="/images/me.jpg"
                    alt={`${profile.fullName} — photo`}
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 halftone opacity-30 pointer-events-none" aria-hidden />
                  <span className="absolute top-3 right-3 text-4xl doodle-star wobble">★</span>
                </div>
                <div className="caption">— a photo of me —</div>
              </div>

              <a
                href="https://github.com/Devin-M5706"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub: Devin-M5706"
                className="hidden md:block absolute -bottom-6 left-8 tilt-r-sm transition-transform hover:rotate-0 hover:scale-105"
              >
                <div className="bg-white p-1.5 border-2 border-[var(--ink)] shadow-[3px_4px_0_var(--ink)]">
                  <img
                    src="/images/94712321.jpg"
                    alt="GitHub avatar"
                    className="w-16 h-16 object-cover bg-white"
                  />
                </div>
                <p className="font-script text-xl text-[var(--paper)] mt-1 text-center">GitHub</p>
              </a>
            </div>

            <div className="md:col-span-7 relative">
              <p className="font-script text-3xl md:text-5xl text-[var(--blue)] leading-tight">
                Hi, I'm <span className="font-display text-[var(--blue)]">{profile.nickname}</span>
              </p>
              <p className="font-script text-2xl md:text-3xl text-[var(--ink-soft)] mt-1 leading-tight">
                You can call me
              </p>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-[var(--green)] leading-[0.95] mt-1 squiggle-under inline-block">
                {profile.fullName}
              </h1>

              <p className="font-hand text-base md:text-lg text-[var(--ink-soft)] mt-6 max-w-xl leading-relaxed">
                I'm a <span className="font-display text-[var(--green)]">{profile.role}</span> based in {profile.location}, currently shipping{" "}
                <span className="relative inline-block px-1.5 py-0.5 bg-[var(--yellow)] font-display text-sm md:text-base text-[var(--ink)] -rotate-1">
                  {heroWords[wordIdx]}
                </span>.
                I build things at the hardware-software boundary — on-device ML, RAG pipelines, autonomous robots, and the occasional neural network in Minecraft redstone.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#work" className="marker-oval green">See My Work →</a>
                <a href="#contact" className="marker-oval yellow">Let's Connect</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-10 px-2 flex flex-wrap items-center gap-4">
        <div className="halftone-chip tilt-r-sm">engineer · builder · researcher</div>
        <div className="font-script text-2xl text-[var(--yellow)]">↳ scroll to peek inside</div>
      </div>
    </section>
  );
}
