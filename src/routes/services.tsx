import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Pricing — JessicaHelen Salon" },
      { name: "description", content: "Knotless braids, crochet, stitch, tribal, twists with extensions, and natural hair care. View pricing and book online." },
      { property: "og:title", content: "Services & Pricing — JessicaHelen Salon" },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

type Item = { name: string; price: string; time: string };
type Category = { key: string; name: string; items: Item[] };

const categories: Category[] = [
  {
    key: "knotless",
    name: "Knotless Braids",
    items: [
      { name: "Large", price: "$175", time: "210 min" },
      { name: "Medium", price: "$245", time: "330 min" },
      { name: "Small", price: "$280", time: "480 min" },
      { name: "Refresh", price: "$140+", time: "300 min" },
    ],
  },
  {
    key: "braids",
    name: "Braids & Twists",
    items: [
      { name: "Crochet", price: "$175", time: "300 min" },
      { name: "Stitch", price: "$140+", time: "240 min" },
      { name: "Tribal", price: "$210+", time: "360 min" },
      { name: "Twists with Extensions", price: "$175+", time: "360+ min" },
    ],
  },
  {
    key: "natural",
    name: "Natural Hair Care",
    items: [
      { name: "Express Natural Style", price: "$90+", time: "180 min" },
      { name: "Full Natural Hair Care", price: "$0+", time: "10+ min" },
    ],
  },
];

function Services() {
  const [active, setActive] = useState<string>("all");
  const shown = active === "all" ? categories : categories.filter((c) => c.key === active);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-[0.3em] text-primary">Menu</span>
        <h1 className="mt-4 text-5xl md:text-6xl">Services & Pricing</h1>
        <p className="mt-5 text-muted-foreground">
          Shampoo, condition, and blow-dry are included with most services.
          Hair is included for most styles (Colors: 1, 1B, 2, 4, 27, 30).
        </p>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {[{ key: "all", name: "All" }, ...categories].map((c) => (
          <button
            key={c.key}
            onClick={() => setActive(c.key)}
            className={`rounded-full px-5 py-2 text-xs uppercase tracking-widest border transition ${
              active === c.key
                ? "border-transparent text-primary-foreground"
                : "border-border text-foreground hover:bg-muted"
            }`}
            style={active === c.key ? { background: "var(--gradient-brand)" } : undefined}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="mt-14 space-y-14">
        {shown.map((cat) => (
          <div key={cat.key}>
            <h2 className="text-3xl md:text-4xl mb-6">{cat.name}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {cat.items.map((i) => (
                <div
                  key={i.name}
                  className="group relative rounded-2xl border border-border/60 bg-card p-7 flex items-start justify-between gap-6 overflow-hidden hover:border-primary/40 hover:shadow-[var(--shadow-elegant)] hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-secondary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div>
                    <h3 className="text-2xl">{i.name}</h3>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground mt-2">{i.time}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl gradient-text font-serif">{i.price}</div>
                    <a
                      href="https://book.glossgenius.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-block text-[0.65rem] uppercase tracking-[0.25em] text-primary hover:text-secondary transition-colors"
                    >
                      Book →
                    </a>
                  </div>
                </div>
              ))}

            </div>
          </div>
        ))}
      </div>

      <p className="mt-16 text-center text-xs uppercase tracking-widest text-muted-foreground">
        Cancellation policy: 20% fee for less than 24-hour notice
      </p>
    </section>
  );
}
