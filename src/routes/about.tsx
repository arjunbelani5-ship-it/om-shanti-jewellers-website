import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { site } from "@/content/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Om Shanti Jewellers" },
      { name: "description", content: `Learn the story of ${site.name} — a family jeweller dedicated to craftsmanship, trust, and tradition.` },
      { property: "og:title", content: "About Om Shanti Jewellers" },
      { property: "og:description", content: "Our story, values and craftsmanship." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="Our Story" title="About Us" />
      <div className="container-page grid gap-12 py-16 md:grid-cols-2">
        <div className="space-y-5 text-base leading-relaxed text-foreground/85">
          <p>
            {site.name} has been a trusted name for fine jewellery and sacred articles for generations.
            What began as a small family workshop has grown into a beloved destination for hallmarked
            gold, pure silver, healing crystals, and authentic astrological guidance.
          </p>
          <p>
            Every piece in our store is chosen with care. Our gold and silver are BIS hallmarked,
            our crystals are sourced from trusted suppliers, and our astrology services are rooted
            in classical Vedic tradition.
          </p>
          <p>
            We believe jewellery is more than ornament — it is memory, blessing, and craft. Visit
            our store and experience the difference of a true family jeweller.
          </p>
        </div>
        <div className="space-y-6">
          {[
            { t: "Craftsmanship", d: "Master artisans, traditional techniques, modern finish." },
            { t: "Transparency", d: "Hallmarked metals, certified gemstones, honest pricing." },
            { t: "Heritage", d: "A name your family has trusted across generations." },
          ].map((v) => (
            <div key={v.t} className="rounded-md border border-border bg-card p-6">
              <h3 className="font-serif text-2xl text-primary">{v.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
