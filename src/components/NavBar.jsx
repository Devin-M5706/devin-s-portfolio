import { useState, useEffect } from "react";

import { navLinks } from "../constants";

const NavBar = () => {
  // track if the user has scrolled down the page
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    // create an event listener for when the user scrolls
    const handleScroll = () => {
      // check if the user has scrolled down at least 10px
      // if so, set the state to true
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    // add the event listener to the window
    window.addEventListener("scroll", handleScroll);

    // cleanup the event listener when the component is unmounted
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
      <div className="inner">
        <a href="#hero" className="logo">
          Devin Myers
        </a>

        <nav className="desktop">
          <ul>
            {navLinks.map(({ link, name }) => (
              <li key={name} className="group">
                <a href={link}>
                  <span>{name}</span>
                  <span className="underline" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#contact" className="contact-btn group">
          <div className="inner">
            <span>Contact me</span>
          </div>
        </a>

        <button
          className="lg:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle mobile menu"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "0.25rem",
          }}
        >
          <span
            style={{
              display: "block",
              width: "22px",
              height: "2px",
              background: "var(--frieren-silver)",
              margin: "5px 0",
              transition: "all 0.3s",
            }}
          />
          <span
            style={{
              display: "block",
              width: "22px",
              height: "2px",
              background: "var(--frieren-silver)",
              margin: "5px 0",
              transition: "all 0.3s",
            }}
          />
          <span
            style={{
              display: "block",
              width: "22px",
              height: "2px",
              background: "var(--frieren-silver)",
              margin: "5px 0",
              transition: "all 0.3s",
            }}
          />
        </button>
      </div>

      <div
        style={{
          display: mobileOpen ? "flex" : "none",
          flexDirection: "column",
          gap: "1.5rem",
          padding: "1.5rem 1.25rem",
          background: "rgba(6,10,20,0.97)",
          borderTop: "1px solid rgba(196,146,64,0.15)",
          backdropFilter: "blur(12px)",
        }}
      >
        {navLinks.map(({ link, name }) => (
          <a
            key={name}
            href={link}
            onClick={() => setMobileOpen(false)}
            style={{
              fontFamily: '"Cinzel", serif',
              fontSize: "0.78rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--frieren-silver)",
              textDecoration: "none",
            }}
          >
            {name}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setMobileOpen(false)}
          style={{
            fontFamily: '"Cinzel", serif',
            fontSize: "0.78rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--frieren-silver)",
            textDecoration: "none",
          }}
        >
          Contact
        </a>
      </div>
    </header>
  );
};

export default NavBar;
