import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CollectionGrid } from "@/components/site/CollectionGrid";
import { InstagramCTA } from "@/components/site/InstagramCTA";
import { astrologyServices, categoryImages } from "@/content/collections";
import { whatsappLink } from "@/content/site";

const premiumFeatures = [
  "Complete Kundali Analysis",
  "Vedic Astrology Review",
  "Lo Shu Grid Analysis",
  "Vedic Numerology Analysis",
  "Career Guidance",
  "Business Guidance",
  "Relationship Analysis",
  "Wealth Analysis",
  "Crystal Recommendation",
  "Gemstone Recommendation",
  "Navgrah Guidance",
  "Personalized Action Plan",
];

function AstrologyPage() {
  return (
    <div data-cursor="astrology" className="relative overflow-hidden">
      {/* Subtle Purnima moon accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(255,238,200,0.55), transparent 65%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-32 h-80 w-80 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(230,210,255,0.5), transparent 65%)" }}
      />

      <PageHero
        eyebrow="Vedic Guidance"
        title="Astrology & Spiritual Services"
        subtitle="Authentic, personalised consultations rooted in classical Vedic astrology, numerology and energy healing."
        image={categoryImages.astrology}
      >
        <a
          href={whatsappLink("Hello OM Shanti Jewellers, I would like to book an astrology consultation.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Book a Consultation
        </a>
      </PageHero>

      {/* Highlight banners */}
      <section className="container-page pb-8 pt-10">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-md border border-gold/30 bg-gold/10 p-6 text-center">
            <p className="ornament justify-center text-sm">Accessible Guidance</p>
            <h2 className="mt-2 font-serif text-3xl text-primary">Affordable Consultation Services</h2>
            <p className="mt-1 text-lg font-medium text-gold">Starting from ₹99</p>
          </div>
          <div className="rounded-md border border-gold/30 bg-primary p-6 text-center">
            <p className="ornament justify-center text-sm text-gold/80">Exclusive Package</p>
            <h2 className="mt-2 font-serif text-3xl text-primary-foreground">Premium Signature Consultation</h2>
            <p className="mt-1 text-lg font-medium text-gold">₹11,000</p>
          </div>
        </div>
      </section>

      {/* Comparison: Affordable vs Premium */}
      <section className="container-page pb-4">
        <div className="overflow-hidden rounded-md border border-border">
          <div className="grid md:grid-cols-2">
            <div className="bg-card p-8 md:p-10">
              <p className="ornament text-sm">Everyday Access</p>
              <h3 className="mt-2 font-serif text-2xl text-primary">Affordable Guidance</h3>
              <p className="mt-1 text-2xl font-medium text-gold">Starting from ₹99</p>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                <li>• Quick, focused consultations</li>
                <li>• Crystal, numerology & gemstone advice</li>
                <li>• Personalised remedies on WhatsApp</li>
                <li>• Ideal for first-time seekers</li>
              </ul>
              <a
                href={whatsappLink("Hello OM Shanti Jewellers, I would like an affordable consultation starting from ₹99.")}
                target="_blank" rel="noopener noreferrer"
                className="mt-6 inline-block rounded-md border border-primary/30 px-5 py-2.5 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground"
              >Start from ₹99</a>
            </div>
            <div className="relative bg-primary p-8 text-primary-foreground md:p-10">
              <span className="absolute right-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-primary">FEATURED</span>
              <p className="ornament text-sm text-gold/90">Signature Experience</p>
              <h3 className="mt-2 font-serif text-2xl">Premium One-to-One Transformation Consultation</h3>
              <p className="mt-1 text-2xl font-medium text-gold">₹11,000</p>
              <ul className="mt-5 space-y-2 text-sm text-primary-foreground/85">
                <li>• Complete life analysis across all 12 houses</li>
                <li>• Career, business, relationships & wealth</li>
                <li>• Crystal, gemstone & Navgrah remedies</li>
                <li>• Personalised action plan</li>
              </ul>
              <a
                href={whatsappLink("Hello OM Shanti Jewellers, I would like to book the Premium Signature Consultation (₹11,000).")}
                target="_blank" rel="noopener noreferrer"
                className="mt-6 inline-block rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-primary hover:bg-gold/90"
              >Book Premium ₹11,000</a>
            </div>
          </div>
        </div>
      </section>

      <CollectionGrid items={astrologyServices} />

      {/* Premium Signature detail card */}
      <section className="container-page pb-20">
        <div className="rounded-md border border-gold/40 bg-card p-8 md:p-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="ornament justify-center text-sm">The Ultimate Experience</p>
            <h2 className="mt-3 font-serif text-3xl text-primary md:text-4xl">Premium Signature Consultation</h2>
            <p className="mt-4 text-muted-foreground">
              A complete, in-depth spiritual and astrological assessment covering every dimension of your life.
            </p>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {premiumFeatures.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 rounded-md border border-border bg-background px-4 py-3"
              >
                <span className="inline-flex h-2 w-2 shrink-0 rounded-full bg-gold" />
                <span className="text-sm text-foreground">{feature}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href={whatsappLink("Hello OM Shanti Jewellers, I would like to book the Premium Signature Consultation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <svg viewBox="0 0 32 32" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M19.11 17.43c-.27-.14-1.61-.79-1.86-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.18-1.35-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.83-2.01-.22-.53-.45-.46-.61-.47l-.52-.01c-.18 0-.48.07-.73.34s-.95.93-.95 2.27c0 1.34.97 2.63 1.11 2.82.14.18 1.92 2.93 4.66 4.11.65.28 1.16.45 1.55.58.65.21 1.24.18 1.71.11.52-.08 1.61-.66 1.84-1.29.23-.63.23-1.17.16-1.29-.07-.11-.25-.18-.52-.32zM16 3C8.82 3 3 8.82 3 16c0 2.31.61 4.47 1.67 6.34L3 29l6.86-1.8A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.5c-2.07 0-4-.55-5.66-1.5l-.4-.24-4.07 1.07 1.09-3.97-.26-.41A10.46 10.46 0 0 1 5.5 16C5.5 10.2 10.2 5.5 16 5.5S26.5 10.2 26.5 16 21.8 26.5 16 26.5z" />
              </svg>
              Book Premium Signature Consultation
            </a>
          </div>
        </div>
      </section>
      <InstagramCTA page="astrology" />
    </div>
  );
}

export const Route = createFileRoute("/astrology")({
  head: () => ({
    meta: [
      { title: "Astrology Services in Jabalpur — Kundali, Numerology, Gemstones | Om Shanti Jewellers" },
      { name: "description", content: "Kundali analysis & Vedic numerology in Jabalpur. Authentic astrology services — Lo Shu grid, Reiki, gemstone & Navgrah recommendation, marriage compatibility, career & business guidance." },
      { property: "og:title", content: "Astrology Services in Jabalpur — Om Shanti Jewellers" },
      { property: "og:description", content: "Kundali analysis, Vedic numerology, Reiki and gemstone consultations in Jabalpur." },
      { property: "og:url", content: "/astrology" },
    ],
    links: [{ rel: "canonical", href: "/astrology" }],
  }),
  component: AstrologyPage,
});
