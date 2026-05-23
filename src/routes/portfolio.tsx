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
        <span className="text-xs uppercase tracking-[0.3em] text-primary">Gallery</span>
        <h1 className="mt-4 text-5xl md:text-6xl">Portfolio</h1>
        <p className="mt-5 text-muted-foreground">
          A selection of recent work, freshly crafted in studio.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-4">
        {portfolioImages.map((img, i) => (
          <figure key={i} className="group relative overflow-hidden rounded-2xl bg-muted">
            <img
              src={img.src}
              alt={`${img.label} at JessicaHelen Salon`}
              loading="lazy"
              className="object-cover w-full aspect-[4/5] transition-transform duration-500 group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-4 text-sm text-primary-foreground bg-gradient-to-t from-black/70 to-transparent uppercase tracking-widest">
              {img.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
