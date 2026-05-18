import { profile } from "../constants";

export default function About() {
  return (
    <section id="about" className="relative section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-12 gap-8 items-center">

          <div className="md:col-span-5 relative">
            <h2 className="marker-oval blue tilt-l-sm mb-4">About Me</h2>
            <div className="zine-bubble tilt-r-sm max-w-md">
              "Ship the thing. Then make it 10× better."
            </div>
            <span aria-hidden className="absolute -top-6 -right-2 text-5xl wobble-slow doodle-star">✦</span>
          </div>

          <div className="md:col-span-7">
            <div className="sticky-note blue tilt-r-sm">
              <p className="font-hand text-base md:text-lg leading-relaxed">
                {profile.bio}
              </p>
              <p className="font-script text-2xl mt-3 text-[var(--ink-soft)]">
                — {profile.nickname}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
