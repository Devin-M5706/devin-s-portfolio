export default function TapeMarquee({ items = ["BRANDING", "ILLUSTRATION", "PHOTOGRAPHY", "SOCIAL MEDIA", "PACKAGING", "EDITORIAL", "TYPOGRAPHY"] }) {
  const loop = [...items, ...items, ...items];
  return (
    <div className="tape-marquee" aria-hidden>
      <div className="track">
        {loop.map((w, i) => (
          <span key={i} className="inline-flex items-center gap-10">
            {w}
            <span className="star">✶</span>
          </span>
        ))}
      </div>
    </div>
  );
}
