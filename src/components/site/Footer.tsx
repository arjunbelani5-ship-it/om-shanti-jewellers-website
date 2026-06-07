import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { site } from "@/content/site";

export function Footer() {
  const { address } = site;
  return (
    <footer className="mt-24 border-t border-border bg-primary text-primary-foreground">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        <div>
          <h3 className="font-serif text-2xl text-gold">{site.name}</h3>
          <p className="mt-3 max-w-sm text-sm text-primary-foreground/75">
            {site.shortDescription}
          </p>
        </div>

        <div className="text-sm">
          <h4 className="mb-3 font-serif text-lg text-gold">Visit Us</h4>
          <address className="not-italic text-primary-foreground/80">
            {address.line1}<br />
            {address.line2}<br />
            {address.city}, {address.state} {address.pincode}<br />
            {address.country}
          </address>
        </div>

        <div className="text-sm">
          <h4 className="mb-3 font-serif text-lg text-gold">Contact</h4>
          <ul className="space-y-1 text-primary-foreground/80">
            <li>Phone: <a className="hover:text-gold" href={`tel:${site.phone.replace(/\s+/g, "")}`}>{site.phone}</a></li>
            <li>Email: <a className="hover:text-gold" href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
          <h4 className="mt-5 mb-2 font-serif text-lg text-gold">Hours</h4>
          <ul className="space-y-0.5 text-primary-foreground/80">
            {site.hours.map((h) => (
              <li key={h.day}>{h.day}: {h.time}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-primary-foreground/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold"
              aria-label="Follow us on Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <Link to="/about" className="hover:text-gold">About</Link>
            <Link to="/contact" className="hover:text-gold">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
