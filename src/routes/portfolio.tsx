import { createFileRoute } from "@tanstack/react-router";
import { portfolioImages } from "@/data/portfolio";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — JessicaHelen Salon" },
      { name: "description", content: "A gallery of braids, twists and natural hair styling by Jessica in Oakbrook Terrace, IL." },
      { property: "og:title", content: "Portfolio — JessicaHelen Salon" },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="text-center max-w-2xl mx-auto">
        <span className="divider-ornate text-[0.7rem] uppercase tracking-[0.4em]">Gallery</span>
        <h1 className="mt-5 text-5xl md:text-6xl">Portfolio</h1>
        <p className="mt-5 text-muted-foreground leading-relaxed">
          A selection of recent work, freshly crafted in studio.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-5">
        {portfolioImages.map((img, i) => (
          <figure key={i} className="group relative overflow-hidden rounded-2xl bg-muted shadow-[var(--shadow-soft)] lift-hover">
            <img
              src={img.src}
              alt={`${img.label} at JessicaHelen Salon`}
              loading="lazy"
              className="object-cover w-full aspect-[4/5] transition-transform duration-700 group-hover:scale-110"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 text-xs md:text-sm text-primary-foreground uppercase tracking-[0.2em] translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <span className="block h-px w-8 bg-secondary mb-2" />
              {img.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>

  );
}
