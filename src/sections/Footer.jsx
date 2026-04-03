import { socialImgs } from "../constants";

const Footer = () => {
  return (
    <footer className="footer">
      <div
        style={{
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(196,146,64,0.2), transparent)",
          marginBottom: "2rem",
        }}
      />
      <div className="footer-container">
        <div className="flex flex-col justify-center">
          <p
            style={{
              fontFamily: '"Cinzel", serif',
              fontSize: "0.75rem",
              letterSpacing: "0.08em",
              color: "var(--frieren-silver)",
            }}
          >
            The Mage's Portfolio — Penn State CSE
          </p>
        </div>
        <div className="socials">
          {socialImgs.map((socialImg, index) => (
            <div key={index} className="icon">
              <img src={socialImg.imgPath} alt="social icon" />
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-center">
          <p
            className="text-center md:text-end"
            style={{
              fontFamily: '"Cinzel", serif',
              fontSize: "0.72rem",
              letterSpacing: "0.06em",
              color: "var(--frieren-mist)",
            }}
          >
            © {new Date().getFullYear()} Devin Myers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
