import { useState } from "react";
import { profile, socials } from "../constants";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New note from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your mail app…");
  };

  return (
    <section id="contact" className="relative section-padding">
      <div className="max-w-5xl mx-auto">
        <div className="paper-card relative px-5 md:px-12 py-10 md:py-16">
          <div aria-hidden className="absolute right-0 top-0 bottom-0 w-3 md:w-4 bg-[var(--green-deep)]" />
          <div aria-hidden className="absolute right-3 md:right-4 top-0 bottom-0 w-px bg-black/20" />

          <div className="grid md:grid-cols-12 gap-10">

            <div className="md:col-span-5 relative">
              <div className="flex items-center gap-3 mb-6">
                <h2 className="marker-oval red tilt-l-sm">Let's Contact!</h2>
              </div>

              <div className="envelope tilt-l-sm">
                <p className="font-hand text-sm md:text-base text-[var(--ink-soft)] leading-relaxed">
                  <span className="font-display text-xs">P:</span> {profile.phone}<br />
                  <span className="font-display text-xs">E:</span> {profile.email}<br />
                  <span className="font-display text-xs">A:</span> {profile.location}<br />
                  <span className="font-display text-xs">W:</span> {profile.website}
                </p>
              </div>

              <p className="font-script text-3xl text-[var(--blue)] mt-6 tilt-r-sm">
                or find me online ↓
              </p>

              <ul className="mt-3 space-y-2">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 font-hand text-base text-[var(--ink-soft)] hover:text-[var(--red)] transition-colors"
                    >
                      <span className="halftone-chip text-[10px]">{s.name}</span>
                      <span className="font-script text-xl">{s.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <span aria-hidden className="absolute -bottom-2 -left-2 text-5xl wobble doodle-star select-none">★</span>
            </div>

            <div className="md:col-span-7">
              <h3 className="font-display text-2xl md:text-3xl text-[var(--green)] mb-6 leading-tight">
                Send me a note ✎
              </h3>
              <form onSubmit={onSubmit} className="space-y-4">
                <div>
                  <label>Your name</label>
                  <input name="name" value={form.name} onChange={onChange} required placeholder="Your name" />
                </div>
                <div>
                  <label>Email</label>
                  <input type="email" name="email" value={form.email} onChange={onChange} required placeholder="you@example.com" />
                </div>
                <div>
                  <label>Message</label>
                  <textarea name="message" rows={5} value={form.message} onChange={onChange} required placeholder="What are we making together?" />
                </div>
                <button type="submit">Send it ✉ →</button>
                {status && <p className="font-hand text-sm text-[var(--ink-soft)]">{status}</p>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
