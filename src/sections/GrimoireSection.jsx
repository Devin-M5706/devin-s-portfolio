const ENTRIES = [
  {
    id: "I",
    title: "Day X of Comp Eng Advice",
    body: "Posts daily TikTok content breaking down CS and engineering concepts — raw, unscripted, from the dorm. The series has no end date.",
    accent: "sage",
  },
  {
    id: "II",
    title: "Founded an FRC Team at 17",
    body: "Built a FIRST Robotics Competition team from nothing in Richmond, VA. Recruited members, raised funding, and made it to the World Championships — top-20 finish globally in year one.",
    accent: "amber",
  },
  {
    id: "III",
    title: "Trains Pokémon Agents for Fun",
    body: "Built a reinforcement learning agent that plays Pokémon Emerald — entirely from scratch. No RL libraries. Just Python, Lua, a socket bridge, and a Game Boy emulator running at 3×.",
    accent: "sage",
  },
  {
    id: "IV",
    title: "Minecraft is a Dev Environment",
    body: "Seriously. Wired up 784 redstone inputs, a 10-node hidden layer, and 10 output classes inside a Minecraft world. It classifies handwritten digits. It does not compile. It does not need to.",
    accent: "amber",
  },
  {
    id: "V",
    title: "Programs Race Cars on Weekends",
    body: "Embedded systems and sensor integration for Nittany Motorsport's Formula SAE car. Real-time data from an actual vehicle moving at actual speed.",
    accent: "sage",
  },
  {
    id: "VI",
    title: "Never Misses a Hackathon",
    body: "Yale. CMU. LA. The calendar fills itself. Each one ends with a shipped product and a flight home at 5 AM. That's just the schedule.",
    accent: "amber",
  },
  {
    id: "VII",
    title: "ODEs at 9, Three.js at Midnight",
    body: "The dual reality of a Computer Engineering major — spring-mass-dashpot systems in the morning, shader animations before sleep. The math and the magic are the same spell.",
    accent: "sage",
  },
  {
    id: "VIII",
    title: "Yann LeCun Read the Post",
    body: "The Minecraft neural network landed in front of 500,000 people on LinkedIn. One of them was Yann LeCun, Chief AI Scientist at Meta. He left a comment. That was a Tuesday.",
    accent: "amber",
  },
  {
    id: "IX",
    title: "Builds Doors for Others to Walk Through",
    body: "Co-Communications Director at MICS by ColorStack — creating pathways for underrepresented students in CS at Penn State and beyond. The community is part of the craft.",
    accent: "sage",
  },
];

const accentColors = {
  sage: {
    glyph: "var(--frieren-sage-light)",
    border: "rgba(90, 155, 110, 0.22)",
    hoverBorder: "rgba(90, 155, 110, 0.55)",
    glow: "rgba(90, 155, 110, 0.08)",
    hoverGlow: "rgba(90, 155, 110, 0.14)",
    bar: "linear-gradient(90deg, var(--frieren-sage), var(--frieren-amber))",
  },
  amber: {
    glyph: "var(--frieren-amber-light)",
    border: "rgba(196, 146, 64, 0.22)",
    hoverBorder: "rgba(196, 146, 64, 0.55)",
    glow: "rgba(196, 146, 64, 0.06)",
    hoverGlow: "rgba(196, 146, 64, 0.12)",
    bar: "linear-gradient(90deg, var(--frieren-amber), var(--frieren-sage-light))",
  },
};

const GrimoireCard = ({ entry }) => {
  const colors = accentColors[entry.accent];

  return (
    <div
      className="grimoire-card"
      style={{
        position: "relative",
        background: "var(--frieren-dark)",
        border: `1px solid ${colors.border}`,
        borderRadius: "0.75rem",
        padding: "1.75rem 1.5rem 1.5rem",
        transition: "border-color 0.35s ease, box-shadow 0.35s ease",
        boxShadow: `0 0 0 transparent`,
        cursor: "default",
        overflow: "hidden",
        breakInside: "avoid",
        marginBottom: "1.25rem",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = colors.hoverBorder;
        e.currentTarget.style.boxShadow = `0 0 28px ${colors.hoverGlow}`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = colors.border;
        e.currentTarget.style.boxShadow = "0 0 0 transparent";
      }}
    >
      {/* Top accent bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: colors.bar,
          borderRadius: "0.75rem 0.75rem 0 0",
        }}
      />

      {/* Roman numeral glyph */}
      <div
        style={{
          fontFamily: '"Cinzel Decorative", "Cinzel", serif',
          fontSize: "0.65rem",
          letterSpacing: "0.2em",
          color: colors.glyph,
          opacity: 0.7,
          marginBottom: "0.85rem",
        }}
      >
        {entry.id}
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: '"Cinzel", serif',
          fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
          fontWeight: 600,
          color: "var(--frieren-white)",
          letterSpacing: "0.03em",
          marginBottom: "0.75rem",
          lineHeight: 1.35,
        }}
      >
        {entry.title}
      </h3>

      {/* Thin divider */}
      <div
        style={{
          height: "1px",
          background: `linear-gradient(90deg, ${colors.hoverBorder}, transparent)`,
          marginBottom: "0.85rem",
        }}
      />

      {/* Body */}
      <p
        style={{
          fontFamily: '"Mona Sans", sans-serif',
          fontSize: "0.88rem",
          lineHeight: 1.7,
          color: "var(--frieren-silver)",
          margin: 0,
        }}
      >
        {entry.body}
      </p>

      {/* Corner watermark ✦ */}
      <span
        style={{
          position: "absolute",
          bottom: "0.85rem",
          right: "1rem",
          fontSize: "0.6rem",
          color: colors.glyph,
          opacity: 0.3,
          fontFamily: '"Cinzel", serif',
          letterSpacing: "0.1em",
          userSelect: "none",
        }}
      >
        ✦
      </span>
    </div>
  );
};

const GrimoireSection = () => (
  <section
    id="testimonials"
    className="flex-center section-padding"
    style={{ position: "relative", overflow: "hidden" }}
  >
    {/* Frieren character ghost — far left */}
    <img
      src="/images/frieren/frieren-character.png"
      alt=""
      aria-hidden="true"
      style={{
        position: "absolute",
        left: "-3rem",
        bottom: 0,
        height: "80%",
        width: "auto",
        objectFit: "contain",
        opacity: 0.05,
        filter: "grayscale(0.5) saturate(0.4) brightness(1.3)",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />

    <div
      className="w-full h-full md:px-10 px-5"
      style={{ position: "relative", zIndex: 1 }}
    >
      {/* Section header */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.6rem",
          marginBottom: "3rem",
        }}
      >
        <p
          className="chapter-label"
          style={{ letterSpacing: "0.3em" }}
        >
          ✦ — The Grimoire — ✦
        </p>
        <h2
          style={{
            fontFamily: '"Cinzel", serif',
            fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
            fontWeight: 700,
            color: "var(--frieren-white)",
            textAlign: "center",
            marginTop: "0.4rem",
          }}
        >
          Beyond the Spellwork
        </h2>
        <p
          style={{
            fontFamily: '"Mona Sans", sans-serif',
            fontSize: "0.95rem",
            color: "var(--frieren-silver)",
            textAlign: "center",
            maxWidth: "480px",
            lineHeight: 1.6,
          }}
        >
          Every mage keeps a private grimoire — the spells, the detours, the
          things that don't fit neatly on a résumé but explain everything about
          who they are.
        </p>
        <div
          style={{
            height: "1px",
            width: "3.5rem",
            background:
              "linear-gradient(90deg, var(--frieren-sage-light), var(--frieren-amber))",
            marginTop: "0.3rem",
          }}
        />
      </div>

      {/* Masonry-style columns */}
      <div className="lg:columns-3 md:columns-2 columns-1">
        {ENTRIES.map((entry) => (
          <GrimoireCard key={entry.id} entry={entry} />
        ))}
      </div>

      {/* Bottom rune line */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          marginTop: "2.5rem",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            height: "1px",
            flex: 1,
            maxWidth: "120px",
            background:
              "linear-gradient(90deg, transparent, rgba(196,146,64,0.3))",
          }}
        />
        <span
          style={{
            fontFamily: '"Cinzel", serif',
            fontSize: "0.65rem",
            letterSpacing: "0.22em",
            color: "var(--frieren-amber)",
            opacity: 0.6,
            textTransform: "uppercase",
          }}
        >
          Finis
        </span>
        <div
          style={{
            height: "1px",
            flex: 1,
            maxWidth: "120px",
            background:
              "linear-gradient(90deg, rgba(196,146,64,0.3), transparent)",
          }}
        />
      </div>
    </div>
  </section>
);

export default GrimoireSection;
