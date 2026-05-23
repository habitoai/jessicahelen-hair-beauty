import { createFileRoute } from "@tanstack/react-router";
import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import p4 from "@/assets/portfolio-4.jpg";
import p5 from "@/assets/portfolio-5.jpg";
import p6 from "@/assets/portfolio-6.jpg";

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

const images = [
  { src: p1, label: "Knotless Braids" },
  { src: p2, label: "Tribal Braids" },
  { src: p3, label: "Natural Hair" },
  { src: p4, label: "Stitch Braids" },
  { src: p5, label: "Twists" },
  { src: p6, label: "Crochet" },
];

function Portfolio() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-[0.3em] text-primary">Gallery</span>
        <h1 className="mt-4 text-5xl md:text-6xl">Portfolio</h1>
        <p className="mt-5 text-muted-foreground">
          A few of our favorite styles, freshly crafted in studio.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <figure key={i} className="group relative overflow-hidden rounded-2xl">
            <img
              src={img.src}
              alt={img.label}
              loading="lazy"
              width={800}
              height={1024}
              className="object-cover w-full aspect-[4/5] transition-transform duration-500 group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-4 text-sm text-primary-foreground bg-gradient-to-t from-black/60 to-transparent uppercase tracking-widest">
              {img.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
