import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Gift } from "lucide-react";

export const Route = createFileRoute("/gift-cards")({
  head: () => ({
    meta: [
      { title: "Gift Cards — JessicaHelen Salon" },
      { name: "description", content: "Give the gift of beautiful, healthy hair. Digital gift cards starting at $50." },
      { property: "og:title", content: "Gift Cards — JessicaHelen Salon" },
      { property: "og:url", content: "/gift-cards" },
    ],
    links: [{ rel: "canonical", href: "/gift-cards" }],
  }),
  component: GiftCards,
});

const amounts = [50, 75, 100, 200];

function GiftCards() {
  const [amount, setAmount] = useState<number | "custom">(100);
  const [custom, setCustom] = useState("");
  const finalAmount = amount === "custom" ? Number(custom || 0) : amount;

  return (
    <section className="mx-auto max-w-5xl px-6 py-20 md:py-28">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-[0.3em] text-primary">Shop</span>
        <h1 className="mt-4 text-5xl md:text-6xl">Gift Cards</h1>
        <p className="mt-5 text-muted-foreground">
          Give the gift of healthy hair. Digital gift cards are delivered by email and never expire.
        </p>
      </div>

      <div className="mt-14 grid lg:grid-cols-2 gap-10">
        {/* Preview card */}
        <div className="rounded-3xl p-10 text-primary-foreground flex flex-col justify-between aspect-[1.6/1] shadow-[var(--shadow-elegant)]" style={{ background: "var(--gradient-brand)" }}>
          <div className="flex items-center justify-between">
            <Gift className="h-8 w-8" />
            <span className="text-xs uppercase tracking-[0.3em] opacity-90">Gift Card</span>
          </div>
          <div>
            <div className="text-5xl md:text-6xl font-serif">${finalAmount || 0}</div>
            <div className="mt-3 text-sm opacity-90">JessicaHelen The Salon</div>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={(e) => { e.preventDefault(); window.open("https://book.glossgenius.com/", "_blank"); }}
          className="rounded-3xl border border-border bg-card p-8 space-y-6"
        >
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground">Amount</label>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {amounts.map((a) => (
                <button
                  type="button"
                  key={a}
                  onClick={() => setAmount(a)}
                  className={`rounded-lg py-3 text-sm border transition ${
                    amount === a ? "border-transparent text-primary-foreground" : "border-border hover:bg-muted"
                  }`}
                  style={amount === a ? { background: "var(--gradient-brand)" } : undefined}
                >
                  ${a}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setAmount("custom")}
                className={`rounded-lg py-3 text-sm border transition ${
                  amount === "custom" ? "border-transparent text-primary-foreground" : "border-border hover:bg-muted"
                }`}
                style={amount === "custom" ? { background: "var(--gradient-brand)" } : undefined}
              >
                Custom
              </button>
            </div>
            {amount === "custom" && (
              <input
                type="number"
                min="25"
                placeholder="Enter amount"
                value={custom}
                onChange={(e) => setCustom(e.target.value)}
                className="mt-3 w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:border-primary"
              />
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Recipient name</label>
              <input required className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Recipient email</label>
              <input required type="email" className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:border-primary" />
            </div>
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground">Personal message (optional)</label>
            <textarea rows={3} className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:border-primary resize-none" />
          </div>

          <button
            type="submit"
            disabled={!finalAmount}
            className="w-full rounded-full py-3.5 text-sm uppercase tracking-widest text-primary-foreground hover:-translate-y-0.5 transition disabled:opacity-50"
            style={{ background: "var(--gradient-brand)" }}
          >
            Continue to Checkout
          </button>
        </form>
      </div>
    </section>
  );
}
