import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-jewellery.jpg";
import { InstagramCTA } from "@/components/site/InstagramCTA";
import { site, whatsappLink } from "@/content/site";
import { jewellery, silverArticles, crystals, astrologyServices } from "@/content/collections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Om Shanti Jewellers — Jewellery Shop in Jabalpur | Gold, Silver, Crystals & Astrology" },
      { name: "description", content: "Trusted jewellery shop in Jabalpur — hallmarked gold jewellery, pure silver articles, healing crystals, gemstones, Kundali analysis & Vedic numerology." },
      { property: "og:title", content: "Om Shanti Jewellers — Jewellery Shop in Jabalpur" },
      { property: "og:description", content: "Hallmarked gold jewellery, pure silver, crystals and astrology in Jabalpur — crafted with care for generations." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "JewelryStore",
          name: site.name,
          description: site.shortDescription,
          telephone: site.phone,
          email: site.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: `${site.address.line1}, ${site.address.line2}`,
            addressLocality: site.address.city,
            addressRegion: site.address.state,
            postalCode: site.address.pincode,
            addressCountry: site.address.country,
          },
        }),
      },
    ],
  }),
  component: Home,
});

const categories = [
  { to: "/jewellery", title: "Jewellery", items: jewellery },
  { to: "/silver-articles", title: "Silver Articles", items: silverArticles },
  { to: "/crystals", title: "Crystals", items: crystals },
  { to: "/astrology", title: "Astrology Services", items: astrologyServices },
] as const;

const trustBadges = [
  { t: "Trusted Local Business", d: "A familiar name in Sadar, Jabalpur — built on years of personal relationships." },
  { t: "Personalized Guidance", d: "One-to-one consultation for every jewellery, crystal or spiritual need." },
  { t: "Authentic Crystals & Gemstones", d: "Hand-picked, energy-tested crystals and certified Vedic gemstones." },
  { t: "Quality Gold Jewellery", d: "BIS hallmarked gold pieces with transparent weight & purity." },
  { t: "Premium Silver Articles", d: "Pure silver pooja items, utensils and gift articles — heirloom quality." },
];

const testimonials = [
  { name: "Anjali S.", text: "Bought my wedding set here — beautiful craftsmanship and very honest pricing. Highly recommend!", role: "Bride, Jabalpur" },
  { name: "Rakesh M.", text: "The Kundali analysis was incredibly detailed. Their gemstone recommendation truly helped my business.", role: "Business Owner" },
  { name: "Priya K.", text: "Got my daughter's first crystal bracelet — the staff explained everything with so much patience.", role: "Customer" },
];

const faqs = [
  { q: "Is all your gold jewellery BIS hallmarked?", a: "Yes — every gold piece carries the BIS hallmark with purity (22K/18K) and weight clearly certified." },
  { q: "Do you offer custom or made-to-order jewellery?", a: "Absolutely. Share your design idea or reference and our master artisans will craft it for you." },
  { q: "Are your crystals and gemstones authentic?", a: "Yes — every crystal is hand-picked and our Vedic gemstones come with authenticity assurance." },
  { q: "How does an astrology consultation work?", a: "You can book a service over WhatsApp. We collect your birth details and share a written analysis plus voice/video consultation." },
  { q: "Do I need to visit the store for a consultation?", a: "No — most consultations are done online via WhatsApp. You may also visit our Sadar, Jabalpur store." },
  { q: "What's included in the Premium Signature Consultation?", a: "A complete life analysis: Kundali, numerology, Lo Shu, career, business, relationships, wealth, crystal & gemstone remedies, and an action plan." },
  { q: "Do you ship products outside Jabalpur?", a: "Yes — we ship safely across India. WhatsApp us for shipping details and charges." },
  { q: "Do you accept exchange or buy-back of old gold?", a: "Yes — we offer fair, transparent exchange and buy-back for old gold jewellery." },
  { q: "How can I pay?", a: "Cash, UPI, card, bank transfer — all standard payment methods are accepted at the store." },
  { q: "How do I book a service?", a: "Tap any 'Book on WhatsApp' button on our site or call us directly at " + site.phone + "." },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container-page grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
          <div>
            <div className="ornament mb-6">{site.tagline}</div>
            <h1 className="text-balance text-5xl text-primary md:text-7xl">
              {site.name}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {site.shortDescription} Trusted jewellery shop in Jabalpur for gold, silver,
              crystals, gemstones and authentic Vedic astrology.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/jewellery"
                className="rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Explore Collections
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-primary/30 px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 -z-10 rounded-md bg-gold/30 blur-2xl" />
            <img
              src={heroImg}
              alt="Handcrafted Indian gold jewellery on maroon silk"
              width={1600}
              height={1100}
              className="rounded-md border border-border object-cover shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-t border-border/70 bg-accent/20">
        <div className="container-page py-20">
          <div className="text-center">
            <div className="ornament mb-4">What we offer</div>
            <h2 className="text-4xl text-primary md:text-5xl">A house of timeless treasures</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <Link
                key={c.to}
                to={c.to}
                className="group block rounded-md border border-border bg-card p-7 transition-shadow hover:shadow-md"
              >
                <h3 className="font-serif text-2xl text-primary">{c.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  {c.items.slice(0, 3).map((i) => i.name).join(" · ")} and more.
                </p>
                <span className="mt-5 inline-block text-xs uppercase tracking-[0.2em] text-gold group-hover:underline">
                  Discover →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="container-page py-20">
        <div className="text-center">
          <div className="ornament mb-3 justify-center">Why families choose us</div>
          <h2 className="font-serif text-3xl text-primary md:text-4xl">Trusted in Jabalpur</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
          {trustBadges.map((b) => (
            <div key={b.t} className="rounded-md border border-border bg-card p-5">
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 text-gold">★</div>
              <h3 className="font-serif text-lg text-primary">{b.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials & Reviews CTA */}
      <section className="border-t border-border/70 bg-accent/20">
        <div className="container-page py-20">
          <div className="text-center">
            <div className="ornament mb-3 justify-center">Customer Testimonials</div>
            <h2 className="font-serif text-3xl text-primary md:text-4xl">Loved by our customers</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-md border border-border bg-card p-6">
                <div className="text-gold">★★★★★</div>
                <blockquote className="mt-3 text-sm leading-relaxed text-foreground/85">"{t.text}"</blockquote>
                <figcaption className="mt-4 text-xs text-muted-foreground">
                  <span className="font-semibold text-primary">{t.name}</span> · {t.role}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 rounded-md border border-gold/40 bg-card p-6 text-center md:p-8">
            <h3 className="font-serif text-xl text-primary md:text-2xl">See us on Google Reviews</h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
              Read what local Jabalpur families say about Om Shanti Jewellers — or leave us a review of your own.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                href={site.social.googleReviews}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Read Google Reviews
              </a>
              <a
                href={site.social.googleReviews}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-primary/30 px-5 py-2.5 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Leave a Review
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-page py-20">
        <div className="text-center">
          <div className="ornament mb-3 justify-center">FAQ</div>
          <h2 className="font-serif text-3xl text-primary md:text-4xl">Frequently asked questions</h2>
        </div>
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-border rounded-md border border-border bg-card">
          {faqs.map((f, i) => (
            <details key={i} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-left">
                <span className="font-serif text-base text-primary md:text-lg">{f.q}</span>
                <span className="text-gold transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <InstagramCTA page="index" />
    </>
  );
}
