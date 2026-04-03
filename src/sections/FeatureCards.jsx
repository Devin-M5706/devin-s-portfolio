import { abilities } from "../constants";

const FeatureCards = () => (
  <div className="w-full padding-x-lg">
    <div className="mx-auto grid-3-cols">
      {abilities.map(({ imgPath, title, desc }) => (
        <div key={title} className="ability-card">
          <div
            style={{
              height: "2px",
              background:
                "linear-gradient(90deg, var(--frieren-sage), var(--frieren-amber))",
              borderRadius: "999px",
              marginBottom: "1rem",
            }}
          />
          <div
            className="size-14 flex items-center justify-center rounded-full"
            style={{
              background: "rgba(58,107,74,0.12)",
              border: "1px solid rgba(90,155,110,0.2)",
            }}
          >
            <img src={imgPath} alt={title} />
          </div>
          <h3
            className="text-2xl font-semibold mt-2"
            style={{
              fontFamily: '"Cinzel", serif',
              color: "var(--frieren-white)",
              letterSpacing: "0.04em",
            }}
          >
            {title}
          </h3>
          <p className="text-lg" style={{ color: "var(--frieren-silver)" }}>
            {desc}
          </p>
        </div>
      ))}
    </div>
  </div>
);

export default FeatureCards;
