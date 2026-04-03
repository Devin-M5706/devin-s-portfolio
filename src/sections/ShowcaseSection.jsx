import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const rydeRef = useRef(null);
  const libraryRef = useRef(null);
  const ycDirectoryRef = useRef(null);

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 },
    );

    // Animations for each app showcase
    const cards = [rydeRef.current, libraryRef.current, ycDirectoryRef.current];

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        },
      );
    });
  }, []);

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="flex flex-col items-center mb-12 gap-3">
          <p className="chapter-label">— Chapter II —</p>
          <div className="section-badge">Artifacts &amp; Relics</div>
          <h2
            style={{
              fontFamily: '"Cinzel", serif',
              fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
              fontWeight: 700,
              textAlign: "center",
              color: "var(--frieren-white)",
              marginTop: "0.75rem",
            }}
          >
            Artifacts Crafted Along the Journey
          </h2>
          <p
            className="text-white-50 text-center max-w-xl"
            style={{ color: "var(--frieren-silver)" }}
          >
            Every project is an artifact — forged through curiosity, honed
            through craft, and left behind as proof of the journey.
          </p>
          <div
            style={{
              height: "1px",
              width: "3rem",
              background:
                "linear-gradient(90deg, var(--frieren-sage-light), var(--frieren-amber))",
              margin: "0.25rem auto 0",
            }}
          />
        </div>

        <div className="showcaselayout">
          <div ref={rydeRef} className="first-project-wrapper">
            <div className="image-wrapper">
              <img
                src="/images/frieren/frieren-era-meteors.png"
                alt="Minecraft Redstone Neural Network"
              />
            </div>
            <div className="text-content">
              <h2>Minecraft Redstone Neural Network</h2>
              <p className="text-white-50 md:text-xl">
                A fully functional neural network built inside Minecraft using
                only redstone logic — 784 inputs, 10-node hidden layer, 10
                output classes. 83% accuracy on MNIST digit classification. No
                code. Pure in-game logic gates. 500K+ LinkedIn impressions,
                comment from Yann LeCun.
              </p>
              <div className="flex gap-2 flex-wrap mt-2">
                <span className="project-badge">Neural Networks</span>
                <span className="project-badge">MNIST</span>
                <span className="project-badge">From Scratch</span>
                <span className="project-badge">500K+ Impressions</span>
              </div>
            </div>
          </div>

          <div className="project-list-wrapper overflow-hidden">
            <div className="project" ref={libraryRef}>
              <div className="image-wrapper bg-[#0d1e14]">
                <img
                  src="/images/frieren/frieren-flowers.png"
                  alt="handsforhearts.health — Apple Watch cardiac arrest detection"
                />
              </div>
              <h2>handsforhearts.health</h2>
            </div>

            <div className="project" ref={ycDirectoryRef}>
              <div className="image-wrapper bg-[#1a1428]">
                <img
                  src="/images/frieren/frieren-journey.png"
                  alt="Pokémon Emerald RL Agent — built from scratch"
                />
              </div>
              <h2>Pokémon Emerald RL Agent</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
