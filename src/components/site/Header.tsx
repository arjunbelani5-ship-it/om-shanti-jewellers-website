import { Link } from "@tanstack/react-router";
import { site } from "@/content/site";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/jewellery", label: "Gold Jewellery" },
  { to: "/silver-articles", label: "Silver Articles" },
  { to: "/crystals", label: "Crystals & Gemstones" },
  { to: "/astrology", label: "Astrology" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="container-page flex items-center justify-between py-4">
        <Link to="/" className="group flex flex-col leading-none">
          <span className="font-serif text-2xl font-semibold text-primary">
            {site.name}
          </span>
          <span className="mt-0.5 text-[10px] uppercase tracking-[0.25em] text-gold">
            Since generations
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm md:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-foreground/75 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary font-semibold" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <a
          href={`tel:${site.phone.replace(/\s+/g, "")}`}
          className="hidden rounded-md border border-primary/30 px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground md:inline-block"
        >
          {site.phone}
        </a>
      </div>

      {/* Mobile nav */}
      <nav className="container-page flex flex-wrap gap-x-4 gap-y-1 pb-3 text-xs md:hidden">
        {nav.map((n) => (
          <Link
            key={n.to}
            to={n.to}
            className="text-foreground/70 hover:text-primary"
            activeProps={{ className: "text-primary font-semibold" }}
            activeOptions={{ exact: n.to === "/" }}
          >
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
