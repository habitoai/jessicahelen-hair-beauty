import { createFileRoute, Link } from "@tanstack/react-router";
import { heroImage, portfolioImages } from "@/data/portfolio";
import { Sparkles, Heart, Scissors } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JessicaHelen Salon | Health & Beauty in Oakbrook Terrace, IL" },
      { name: "description", content: "Braids, twists, and natural hair care in Oakbrook Terrace. Book your appointment with Jessica today." },
      { property: "og:title", content: "JessicaHelen Salon" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  const teasers = [portfolioImages[0], portfolioImages[10], portfolioImages[12]];
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-radial)" }} />
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-20 md:pt-24 md:pb-32 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="divider-ornate text-[0.7rem] uppercase tracking-[0.4em]">
              <Sparkles className="h-3 w-3" /> Oakbrook Terrace, IL
            </span>
            <h1 className="mt-7 text-5xl md:text-7xl leading-[1.02]">
              A journey to <em className="gradient-text">healthy hair.</em>
            </h1>
            <p className="mt-7 text-lg text-muted-foreground max-w-lg leading-relaxed">
              JessicaHelen The Salon is a private studio specializing in knotless braids,
              twists, and natural hair care — built on patience, precision and care.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="https://book.glossgenius.com/"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center rounded-full px-8 py-4 text-xs uppercase tracking-[0.25em] text-primary-foreground shadow-[var(--shadow-elegant)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] transition-all duration-300"
                style={{ background: "var(--gradient-brand)" }}
              >
                Book Now <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
              </a>
              <Link
                to="/services"
                className="inline-flex items-center justify-center rounded-full border border-primary/30 px-8 py-4 text-xs uppercase tracking-[0.25em] text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
              >
                View Services
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-8 rounded-[2rem] opacity-25 blur-3xl" style={{ background: "var(--gradient-brand)" }} />
            <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-secondary/60 rounded-tl-3xl" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-secondary/60 rounded-br-3xl" />
            <img
              src={heroImage}
              alt="Hairstyling work by JessicaHelen"
              className="relative rounded-3xl object-cover w-full aspect-[4/5] shadow-[var(--shadow-elegant)]"
            />
          </div>
        </div>
      </section>


      <section className="border-y border-border/60 bg-card/60 backdrop-blur-sm texture-paper">
        <div className="mx-auto max-w-7xl px-6 py-20 grid md:grid-cols-3 gap-10">
          {[
            { icon: Heart, title: "Healthy Hair First", text: "Every appointment begins with hair integrity in mind." },
            { icon: Scissors, title: "Licensed Since 2015", text: "Douglas J Aveda Institute trained cosmetologist." },
            { icon: Sparkles, title: "Private Studio", text: "An unhurried, intentional one-on-one experience." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="group flex gap-5 lift-hover rounded-2xl p-2">
              <div className="h-14 w-14 shrink-0 rounded-full grid place-items-center text-primary-foreground shadow-[var(--shadow-soft)] transition-transform group-hover:scale-110 group-hover:rotate-6" style={{ background: "var(--gradient-brand)" }}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-2xl">{title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>


      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-primary">Recent Work</span>
            <h2 className="text-4xl md:text-5xl mt-3">Crafted with care</h2>
          </div>
          <Link to="/portfolio" className="hidden sm:inline text-sm uppercase tracking-widest text-primary hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {teasers.map((img, i) => (
            <figure key={i} className="relative overflow-hidden rounded-2xl bg-muted">
              <img src={img.src} alt={img.label} loading="lazy"
                className="object-cover w-full aspect-[4/5] hover:scale-[1.02] transition-transform" />
              <figcaption className="absolute inset-x-0 bottom-0 p-3 text-xs uppercase tracking-widest text-primary-foreground bg-gradient-to-t from-black/60 to-transparent">
                {img.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="rounded-3xl p-10 md:p-16 text-center text-primary-foreground" style={{ background: "var(--gradient-brand)" }}>
          <h2 className="text-4xl md:text-5xl">Ready for your transformation?</h2>
          <p className="mt-4 opacity-90 max-w-xl mx-auto">
            Reserve your seat at the chair and let's begin your journey to healthier hair.
          </p>
          <a
            href="https://book.glossgenius.com/"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-background px-8 py-3.5 text-sm uppercase tracking-widest text-primary hover:-translate-y-0.5 transition"
          >
            Book Your Appointment
          </a>
        </div>
      </section>
    </>
  );
}
