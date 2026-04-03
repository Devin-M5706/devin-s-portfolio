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
                alt="Full-Stack Web Application"
              />
            </div>
            <div className="text-content">
              <h2>Full-Stack Web Application</h2>
              <p className="text-white-50 md:text-xl">
                A full-stack endeavor forged with React, APIs, and modern
                engineering — built to solve real problems and ship real value.
              </p>
              <div className="flex gap-2 flex-wrap mt-2">
                <span className="project-badge">React</span>
                <span className="project-badge">Node.js</span>
                <span className="project-badge">Full-Stack</span>
              </div>
            </div>
          </div>

          <div className="project-list-wrapper overflow-hidden">
            <div className="project" ref={libraryRef}>
              <div className="image-wrapper bg-[#0d1e14]">
                <img
                  src="/images/frieren/frieren-flowers.png"
                  alt="Engineering Capstone"
                />
              </div>
              <h2>Engineering Capstone</h2>
            </div>

            <div className="project" ref={ycDirectoryRef}>
              <div className="image-wrapper bg-[#1a1428]">
                <img
                  src="/images/frieren/frieren-journey.png"
                  alt="Mobile Application"
                />
              </div>
              <h2>Mobile Application</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
