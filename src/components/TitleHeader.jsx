const TitleHeader = ({ title, sub, chapter }) => {
  return (
    <div className="flex flex-col items-center gap-5">
      {chapter && <div className="chapter-label">{chapter}</div>}
      <div className="section-badge">
        <p>{sub}</p>
      </div>
      <div>
        <h1 className="font-display font-semibold md:text-5xl text-3xl text-center">
          {title}
        </h1>
        <div
          style={{
            height: "1px",
            width: "3rem",
            background:
              "linear-gradient(90deg, var(--frieren-sage-light), var(--frieren-amber))",
            margin: "0.5rem auto 0",
          }}
        />
      </div>
    </div>
  );
};

export default TitleHeader;
