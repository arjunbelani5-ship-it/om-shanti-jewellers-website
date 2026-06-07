import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { site, whatsappLink } from "@/content/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Om Shanti Jewellers" },
      { name: "description", content: `Visit ${site.name} or get in touch by phone, WhatsApp or email. Store hours and Google Maps directions inside.` },
      { property: "og:title", content: "Contact Om Shanti Jewellers" },
      { property: "og:description", content: "Address, phone, WhatsApp and Google Maps directions." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const { address } = site;
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Visit our store"
        subtitle="We'd love to welcome you. Walk in, call us, or message us on WhatsApp."
      />

      <div className="container-page grid gap-10 py-16 md:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-md border border-border bg-card p-6">
            <h3 className="font-serif text-2xl text-primary">Address</h3>
            <address className="mt-2 not-italic text-sm text-foreground/85">
              {address.line1}<br />
              {address.line2}<br />
              {address.city}, {address.state} {address.pincode}<br />
              {address.country}
            </address>
            <a
              href={site.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-gold hover:underline"
            >
              Get directions →
            </a>
          </div>

          <div className="rounded-md border border-border bg-card p-6">
            <h3 className="font-serif text-2xl text-primary">Reach us</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>Phone: <a className="text-primary hover:underline" href={`tel:${site.phone.replace(/\s+/g, "")}`}>{site.phone}</a></li>
              <li>Email: <a className="text-primary hover:underline" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-4 py-2 text-xs font-semibold text-white"
                >
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-md border border-border bg-card p-6">
            <h3 className="font-serif text-2xl text-primary">Store hours</h3>
            <ul className="mt-3 space-y-1 text-sm text-foreground/85">
              {site.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span>{h.day}</span><span className="text-muted-foreground">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-md border border-border bg-card p-6">
            <h3 className="font-serif text-2xl text-primary">Follow us</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Follow Us On Instagram for jewellery, silver articles, crystals, gemstones, astrology insights, and spiritual guidance.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-primary/30 px-4 py-2 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                Instagram
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-primary/30 px-4 py-2 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Facebook
              </a>
              <a
                href={site.social.googleReviews}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-primary/30 px-4 py-2 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Google Reviews
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {/* Business info card with Purnima moon accent */}
          <div className="relative overflow-hidden rounded-md border border-gold/40 bg-card p-6 shadow-sm">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-gold/30 to-transparent blur-2xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute right-4 top-4 h-12 w-12 rounded-full border border-gold/40 bg-[radial-gradient(circle_at_30%_30%,_var(--color-gold)_0%,_transparent_70%)] opacity-60"
            />
            <p className="ornament text-xs">Find us</p>
            <h3 className="mt-2 font-serif text-2xl text-primary">
              OM SHANTI JEWELLERS
            </h3>
            <p className="mt-1 text-sm text-foreground/85">
              Sadar, Jabalpur, Madhya Pradesh
            </p>
            <p className="mt-1 text-sm text-foreground/85">
              Phone:{" "}
              <a
                href={`tel:${site.phone.replace(/\s+/g, "")}`}
                className="text-primary hover:text-gold"
              >
                +91 9752721761
              </a>
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={site.googleMapsDirectionsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold-foreground shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Get Directions →
              </a>
              <a
                href={site.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-primary/30 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary hover:bg-primary hover:text-primary-foreground"
              >
                View on Google Maps
              </a>
            </div>
          </div>

          <div className="aspect-[4/3] w-full overflow-hidden rounded-md border border-border bg-card md:aspect-auto md:h-[500px]">
            <iframe
              title={`Map to ${site.name}`}
              src={site.googleMapsEmbedSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </>
  );
}
