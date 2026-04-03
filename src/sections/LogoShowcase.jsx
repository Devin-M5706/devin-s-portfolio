import { logoIconsList } from "../constants";

const LogoIcon = ({ icon }) => {
  return (
    <div className="flex-none flex-center marquee-item">
      <img
        src={icon.imgPath}
        alt={icon.name}
        style={{ filter: "grayscale(0.3) opacity(0.85)" }}
      />
    </div>
  );
};

const LogoShowcase = () => (
  <div className="md:my-20 my-10 relative">
    <div className="flex flex-col items-center mb-6 gap-2">
      <p className="chapter-label">Scrolls of Mastery</p>
      <div
        style={{
          height: "1px",
          width: "2rem",
          background:
            "linear-gradient(90deg, var(--frieren-sage-light), var(--frieren-amber))",
        }}
      />
    </div>

    <div className="gradient-edge" />
    <div className="gradient-edge" />

    <div className="marquee h-52">
      <div className="marquee-box md:gap-12 gap-5">
        {logoIconsList.map((icon, index) => (
          <LogoIcon key={index} icon={icon} />
        ))}

        {logoIconsList.map((icon, index) => (
          <LogoIcon key={index} icon={icon} />
        ))}
      </div>
    </div>
  </div>
);

export default LogoShowcase;
