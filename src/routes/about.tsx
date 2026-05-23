import { createFileRoute } from "@tanstack/react-router";
import about from "@/assets/about.jpg";
import { Check } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — JessicaHelen Salon" },
      { name: "description", content: "Meet Jessica — licensed cosmetologist since 2015, Douglas J Aveda Institute. A journey to healthy hair in Oakbrook Terrace, IL." },
      { property: "og:title", content: "About — JessicaHelen Salon" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const policies = [
  "Ages 10 and up.",
  "Punctuality is appreciated — please arrive on time.",
  "Tipping is welcomed in cash or via the booking platform.",
  "24-hour notice required for cancellations or reschedules.",
  "Cancellations with less than 24h notice incur a 20% fee.",
];

function About() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <div className="grid lg:grid-cols-2 gap-14 items-start">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-primary">About</span>
          <h1 className="mt-4 text-5xl md:text-6xl">Meet Jessica</h1>
          <div className="prose prose-neutral mt-6 text-muted-foreground space-y-4 max-w-none">
            <p>
              Jessica earned her cosmetology license in 2015 from the Douglas J Aveda Institute,
              where she fell in love with the artistry — and the science — of healthy hair.
            </p>
            <p>
              JessicaHelen The Salon was founded on a single belief: every client deserves a
              beautiful style <em>and</em> stronger hair when they leave the chair than when they sat in it.
              Each appointment is an intentional, unhurried experience tailored to your hair's needs.
            </p>
            <p className="not-italic text-foreground">
              <strong>Visit:</strong> 17W715 Butterfield Road, Suite B, Oakbrook Terrace, IL 60181
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-border bg-card p-6">
            <h2 className="text-2xl">Salon Policies</h2>
            <ul className="mt-4 space-y-3">
              {policies.map((p) => (
                <li key={p} className="flex gap-3 text-sm text-muted-foreground">
                  <Check className="h-5 w-5 text-primary shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs uppercase tracking-widest text-primary">
              Cancellation fee: 20% for less than 24h notice
            </p>
          </div>
        </div>

        <div className="relative lg:sticky lg:top-28">
          <div className="absolute -inset-6 rounded-3xl opacity-25 blur-2xl" style={{ background: "var(--gradient-brand)" }} />
          <img
            src={about}
            alt="Inside JessicaHelen The Salon"
            width={1400}
            height={1000}
            loading="lazy"
            className="relative rounded-3xl object-cover w-full aspect-[4/3] shadow-[var(--shadow-elegant)]"
          />
        </div>
      </div>
    </section>
  );
}
