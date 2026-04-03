import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import AnimatedCounter from "../components/AnimatedCounter";
import Button from "../components/Button";
import { words } from "../constants";
import HeroExperience from "../components/models/hero_models/HeroExperience";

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
                Shaping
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
              <h1>that Deliver Results</h1>
            </div>

            <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">
              Hi, I'm Devin Myers, a Computer Engineering student at Penn State
              with a passion for building innovative projects.
            </p>

            <Button
              text="Begin the Journey"
              className="md:w-80 md:h-16 w-60 h-12"
              id="counter"
            />
          </div>
        </header>

        {/* RIGHT: 3D Model or Visual */}
        <figure>
          <div className="hero-3d-layout">
            <HeroExperience />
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
