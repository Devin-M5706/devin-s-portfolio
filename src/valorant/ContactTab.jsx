import { useState } from "react";
import emailjs from "@emailjs/browser";
import TabShell from "./TabShell";
import { profile, socials } from "../constants";

const EMAILJS = {
  serviceId: import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY,
};

export default function ContactTab() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    // Not configured yet — fall back to the visitor's mail app.
    if (!EMAILJS.serviceId || !EMAILJS.templateId || !EMAILJS.publicKey) {
      const subject = encodeURIComponent(`New message from ${form.name || "a visitor"}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("OPENING YOUR MAIL APP…");
      return;
    }

    setSending(true);
    setStatus("SENDING…");
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: form.name,
          reply_to: form.email,
          message: form.message,
        },
        { publicKey: EMAILJS.publicKey }
      );
      setStatus("MESSAGE SENT — GG ✓");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus(`SEND FAILED — EMAIL ME AT ${profile.email.toUpperCase()}`);
    } finally {
      setSending(false);
    }
  };

  return (
    <TabShell kicker="Comms" title="CONTACT" num="04">
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left: direct lines + socials */}
        <div className="lg:col-span-5 space-y-4 stagger">
          <section className="val-panel cut-both p-5 md:p-6">
            <p className="val-kicker mb-4">// Direct lines</p>
            <dl className="space-y-3 font-cond">
              {[
                ["EMAIL", profile.email, `mailto:${profile.email}`],
                ["PHONE", profile.phone, `tel:${profile.phone.replace(/[^+\d]/g, "")}`],
                ["LOCATION", profile.location, null],
                ["SITE", profile.website, `https://${profile.website}`],
              ].map(([label, value, href]) => (
                <div key={label} className="flex items-baseline gap-4">
                  <dt className="w-20 shrink-0 text-[10px] tracking-[0.25em] text-[var(--val-gray)]">
                    {label}
                  </dt>
                  <dd className="text-base tracking-[0.06em]">
                    {href ? (
                      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="hover:text-[var(--val-red)] transition-colors">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="val-panel cut-tl p-5 md:p-6">
            <p className="val-kicker mb-4">// Party finder</p>
            <ul className="space-y-2">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between border border-[var(--val-line)] hover:border-[var(--val-red)] px-4 py-2.5 transition-colors cut-tl"
                  >
                    <span className="font-cond font-semibold text-sm tracking-[0.2em] uppercase">
                      {s.name}
                    </span>
                    <span className="font-cond text-xs tracking-[0.1em] text-[var(--val-gray)] group-hover:text-[var(--val-red)] transition-colors">
                      {s.handle} →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Right: message form */}
        <div className="lg:col-span-7">
          <section className="val-panel cut-both p-5 md:p-7 anim-fade-up" style={{ animationDelay: "160ms" }}>
            <p className="val-kicker mb-1">// Send message</p>
            <h2 className="font-display text-3xl tracking-wide mb-6">TEAM CHAT</h2>
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-cond text-[10px] tracking-[0.25em] uppercase text-[var(--val-gray)] mb-1.5">
                    Callsign / Name
                  </label>
                  <input name="name" value={form.name} onChange={onChange} required placeholder="Your name" className="val-input" />
                </div>
                <div>
                  <label className="block font-cond text-[10px] tracking-[0.25em] uppercase text-[var(--val-gray)] mb-1.5">
                    Email
                  </label>
                  <input type="email" name="email" value={form.email} onChange={onChange} required placeholder="you@example.com" className="val-input" />
                </div>
              </div>
              <div>
                <label className="block font-cond text-[10px] tracking-[0.25em] uppercase text-[var(--val-gray)] mb-1.5">
                  Message
                </label>
                <textarea name="message" rows={6} value={form.message} onChange={onChange} required placeholder="What are we building together?" className="val-input resize-none" />
              </div>
              <div className="flex items-center gap-4">
                <button type="submit" disabled={sending} className="val-btn text-sm disabled:opacity-60 disabled:pointer-events-none">
                  {sending ? "Sending…" : "Send message →"}
                </button>
                {status && (
                  <p className="font-cond text-xs tracking-[0.2em] text-[var(--val-teal)]">{status}</p>
                )}
              </div>
            </form>
          </section>
        </div>
      </div>
    </TabShell>
  );
}
