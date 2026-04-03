import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import AnimatedCounter from "../components/AnimatedCounter";
import Button from "../components/Button";
import { words } from "../constants";

const STARS = Array.from({ length: 75 }, (_, i) => ({
  id: i,
  top: `${(i * 37 + 13) % 100}%`,
  left: `${(i * 53 + 7) % 100}%`,
  size: `${(i % 3) + 1}px`,
  duration: `${(i % 5) + 3}s`,
  delay: `${(i * 3) % 8}s`,
}));

const Hero = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".hero-text h1",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power2.inOut" },
    );
  });

  return (
    <section id="hero" className="relative overflow-hidden">
      {/* Star field */}
      <div className="star-field">
        {STARS.map((star) => (
          <span
            key={star.id}
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              animationDuration: star.duration,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      {/* Atmospheric overlay */}
      <div className="hero-atmosphere" />

      {/* Sage glow orb — top right */}
      <div
        className="magic-orb sage"
        style={{
          width: "500px",
          height: "500px",
          top: "-10%",
          right: "-5%",
          zIndex: 0,
        }}
      />

      {/* Amber glow orb — bottom left */}
      <div
        className="magic-orb amber"
        style={{
          width: "300px",
          height: "300px",
          bottom: "10%",
          left: "5%",
          zIndex: 0,
        }}
      />

      <div className="hero-layout">
        {/* LEFT: Hero Content */}
        <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
          <div className="flex flex-col gap-7">
            {/* Chapter label */}
            <p className="chapter-label mb-2">
              — Prologue: The Mage's Arrival —
            </p>

            {/* Badge */}
            <div className="hero-badge w-fit mb-4">
              Penn State Computer Engineering
            </div>

            <div className="hero-text">
              <h1>
                Casting
                <span className="slide">
                  <span className="wrapper">
                    {words.map((word, index) => (
                      <span
                        key={index}
                        className="flex items-center md:gap-3 gap-1 pb-2"
                      >
                        <img
                          src={word.imgPath}
                          alt="person"
                          className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50"
                        />
                        <span>{word.text}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </h1>
              <h1>into Real Projects</h1>
              <h1>that Ship Real Value</h1>
            </div>

            <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">
              Hi, I'm Devin Myers — CE student at Penn State (Class of 2028),
              AI/ML builder, and daily content creator. I build neural networks
              in Minecraft and RL agents from scratch.
            </p>

            <Button
              text="Begin the Journey"
              className="md:w-80 md:h-16 w-60 h-12"
              id="counter"
            />
          </div>
        </header>

        {/* RIGHT: Frieren key visual */}
        <figure>
          <div className="hero-3d-layout" style={{ overflow: "hidden" }}>
            {/* Gradient blend — left edge fades into the dark background */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(90deg, var(--frieren-deep) 0%, rgba(6,10,20,0.55) 30%, rgba(6,10,20,0.1) 60%, transparent 100%)",
                zIndex: 2,
                pointerEvents: "none",
              }}
            />
            {/* Bottom fade */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "35%",
                background:
                  "linear-gradient(to top, var(--frieren-deep) 0%, transparent 100%)",
                zIndex: 2,
                pointerEvents: "none",
              }}
            />
            {/* Top fade */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "15%",
                background:
                  "linear-gradient(to bottom, var(--frieren-deep) 0%, transparent 100%)",
                zIndex: 2,
                pointerEvents: "none",
              }}
            />
            <img
              src="/images/frieren/frieren-s2-visual.png"
              alt="Frieren — Beyond Journey's End"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center top",
                opacity: 0.9,
                filter: "saturate(0.85) brightness(0.9)",
              }}
            />
          </div>
        </figure>
      </div>

      {/* Mist layer */}
      <div className="hero-mist" />

      <AnimatedCounter />
    </section>
  );
};

export default Hero;
