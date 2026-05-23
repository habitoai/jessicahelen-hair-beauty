import { Link, Outlet } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Instagram, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const nav = [
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
  { to: "/gift-cards", label: "Gift Cards" },
] as const;

export function SiteLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-2 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 py-1">
            <img src={logo} alt="JessicaHelen The Salon" className="h-20 md:h-28 w-auto drop-shadow-sm" />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-sm uppercase tracking-widest text-foreground/80 hover:text-primary transition-colors"
                activeProps={{ className: "text-primary" }}
              >
                {n.label}
              </Link>
            ))}
            <a
              href="https://book.glossgenius.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm uppercase tracking-widest text-primary-foreground shadow-[var(--shadow-elegant)] transition-transform hover:-translate-y-0.5"
              style={{ background: "var(--gradient-brand)" }}
            >
              Book
            </a>
          </nav>
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="md:hidden border-t border-border bg-background">
            <div className="px-6 py-4 flex flex-col gap-3">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="text-sm uppercase tracking-widest py-2"
                >
                  {n.label}
                </Link>
              ))}
              <a
                href="https://book.glossgenius.com/"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm uppercase tracking-widest text-primary-foreground"
                style={{ background: "var(--gradient-brand)" }}
              >
                Book Now
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-24 border-t border-border bg-muted/40">
        <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 md:grid-cols-3">
          <div>
            <img src={logo} alt="JessicaHelen The Salon" className="h-24 w-auto" />
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              A journey to healthy hair. Specializing in braids, twists & natural hair care.
            </p>
          </div>
          <div className="space-y-3 text-sm">
            <h4 className="text-base font-semibold text-foreground">Visit</h4>
            <p className="flex items-start gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4 mt-0.5 text-primary" />
              17W715 Butterfield Road, Suite B<br />Oakbrook Terrace, IL 60181
            </p>
            <p className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-4 w-4 text-primary" /> 630-551-6363
            </p>
            <a
              href="https://instagram.com/by_jessicahelen"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary"
            >
              <Instagram className="h-4 w-4 text-primary" /> @by_jessicahelen
            </a>
          </div>
          <div className="space-y-3 text-sm">
            <h4 className="text-base font-semibold text-foreground">Explore</h4>
            <div className="flex flex-col gap-2">
              {nav.map((n) => (
                <Link key={n.to} to={n.to} className="text-muted-foreground hover:text-primary">
                  {n.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} JessicaHelen The Salon®. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
