import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, MapPin, Instagram, Mail } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — JessicaHelen Salon" },
      { name: "description", content: "Get in touch with JessicaHelen Salon in Oakbrook Terrace, IL. Call 630-551-6363 or send us a message." },
      { property: "og:title", content: "Contact — JessicaHelen Salon" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="grid lg:grid-cols-2 gap-14">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-primary">Contact</span>
          <h1 className="mt-4 text-5xl md:text-6xl">Let's talk hair.</h1>
          <p className="mt-5 text-muted-foreground max-w-md">
            Questions about a service or which style is right for you? Reach out — we'll get back within 24 hours.
          </p>
          <div className="mt-10 space-y-5 text-sm">
            <a href="tel:6305516363" className="flex items-center gap-4 group">
              <span className="h-11 w-11 grid place-items-center rounded-full text-primary-foreground" style={{ background: "var(--gradient-brand)" }}>
                <Phone className="h-4 w-4" />
              </span>
              <span className="group-hover:text-primary">630-551-6363</span>
            </a>
            <div className="flex items-start gap-4">
              <span className="h-11 w-11 grid place-items-center rounded-full text-primary-foreground" style={{ background: "var(--gradient-brand)" }}>
                <MapPin className="h-4 w-4" />
              </span>
              <span>17W715 Butterfield Road, Suite B<br />Oakbrook Terrace, IL 60181</span>
            </div>
            <a href="https://instagram.com/by_jessicahelen" target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
              <span className="h-11 w-11 grid place-items-center rounded-full text-primary-foreground" style={{ background: "var(--gradient-brand)" }}>
                <Instagram className="h-4 w-4" />
              </span>
              <span className="group-hover:text-primary">@by_jessicahelen</span>
            </a>
          </div>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="rounded-3xl border border-border bg-card p-8 md:p-10 space-y-5 shadow-[var(--shadow-elegant)]"
        >
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground">Name</label>
            <input required className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:border-primary" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground">Email</label>
            <input required type="email" className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:border-primary" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground">Message</label>
            <textarea required rows={5} className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:border-primary resize-none" />
          </div>
          <button
            type="submit"
            className="w-full rounded-full py-3.5 text-sm uppercase tracking-widest text-primary-foreground hover:-translate-y-0.5 transition"
            style={{ background: "var(--gradient-brand)" }}
          >
            <span className="inline-flex items-center gap-2"><Mail className="h-4 w-4" /> Send Message</span>
          </button>
          {sent && <p className="text-sm text-primary text-center">Thank you — we'll be in touch soon.</p>}
        </form>
      </div>
    </section>
  );
}
