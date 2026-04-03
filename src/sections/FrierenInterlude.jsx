const FrierenInterlude = () => (
  <div
    style={{
      position: "relative",
      width: "100%",
      minHeight: "420px",
      overflow: "hidden",
      margin: "4rem 0",
    }}
  >
    {/* Background key visual */}
    <img
      src="/images/frieren/frieren-key-visual.png"
      alt="Frieren — Beyond Journey's End"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "center 20%",
        filter: "saturate(0.75) brightness(0.45)",
      }}
    />

    {/* Left dark overlay */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(90deg, var(--frieren-deep) 0%, rgba(6,10,20,0.7) 40%, rgba(6,10,20,0.2) 70%, rgba(6,10,20,0.5) 100%)",
        zIndex: 1,
      }}
    />

    {/* Top + bottom fades */}
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "80px",
        background:
          "linear-gradient(to bottom, var(--frieren-deep), transparent)",
        zIndex: 1,
      }}
    />
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: "80px",
        background:
          "linear-gradient(to top, var(--frieren-deep), transparent)",
        zIndex: 1,
      }}
    />

    {/* Ambient sage orb */}
    <div
      style={{
        position: "absolute",
        width: "400px",
        height: "400px",
        right: "5%",
        top: "50%",
        transform: "translateY(-50%)",
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(58,107,74,0.18) 0%, transparent 70%)",
        filter: "blur(40px)",
        zIndex: 1,
        pointerEvents: "none",
      }}
    />

    {/* Content */}
    <div
      style={{
        position: "relative",
        zIndex: 2,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        minHeight: "420px",
        padding: "3rem clamp(1.5rem, 8vw, 6rem)",
        maxWidth: "680px",
      }}
    >
      {/* Decorative rune line */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          marginBottom: "1.75rem",
        }}
      >
        <span
          style={{
            color: "var(--frieren-amber)",
            fontSize: "0.7rem",
            fontFamily: '"Cinzel", serif',
            letterSpacing: "0.25em",
            textTransform: "uppercase",
          }}
        >
          ✦ Frieren: Beyond Journey's End
        </span>
        <div
          style={{
            height: "1px",
            width: "3rem",
            background:
              "linear-gradient(90deg, var(--frieren-amber), transparent)",
          }}
        />
      </div>

      {/* Quote */}
      <blockquote
        style={{
          fontFamily: '"Mona Sans", sans-serif',
          fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
          fontStyle: "italic",
          lineHeight: 1.7,
          color: "var(--frieren-white)",
          margin: 0,
          marginBottom: "1.5rem",
          borderLeft: "2px solid var(--frieren-sage-light)",
          paddingLeft: "1.25rem",
        }}
      >
        "She only lived for a moment in my long life. But even so, she changed
        me greatly. Because she was a human, and I was with her."
      </blockquote>

      {/* Attribution */}
      <p
        style={{
          fontFamily: '"Cinzel", serif',
          fontSize: "0.72rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--frieren-amber-light)",
          margin: 0,
        }}
      >
        — Frieren
      </p>

      {/* Bottom separator */}
      <div
        style={{
          marginTop: "2rem",
          height: "1px",
          width: "5rem",
          background:
            "linear-gradient(90deg, var(--frieren-sage-light), var(--frieren-amber), transparent)",
        }}
      />
    </div>
  </div>
);

export default FrierenInterlude;
