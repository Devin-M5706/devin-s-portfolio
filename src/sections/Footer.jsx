import { profile, socials } from "../constants";

export default function Footer() {
  return (
    <footer className="mt-16 md:mt-24 pb-10 px-4 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="border-t-4 border-dashed border-[var(--yellow)] pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="font-script text-2xl text-[var(--yellow)]">
            ✶ made with paper, ink &amp; pixels ✶
          </p>
          <p className="font-hand text-sm text-[var(--paper)] opacity-80">
            © {new Date().getFullYear()} {profile.fullName} — {profile.location}
          </p>
          <div className="flex flex-wrap gap-2">
            {socials.slice(0, 3).map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="halftone-chip text-[10px]"
              >
                {s.handle}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
