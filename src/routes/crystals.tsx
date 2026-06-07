import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CollectionGrid } from "@/components/site/CollectionGrid";
import { InstagramCTA } from "@/components/site/InstagramCTA";
import { crystals, gemstones, categoryImages } from "@/content/collections";
import { whatsappLink } from "@/content/site";

const crystalGoals = [
  { goal: "Wealth & Prosperity", crystals: "Pyrite, Citrine, Green Jade", msg: "Hello OM Shanti Jewellers, I would like crystal guidance for Wealth & Prosperity." },
  { goal: "Protection", crystals: "Black Tourmaline, Obsidian, Shungite", msg: "Hello OM Shanti Jewellers, I would like crystal guidance for Protection." },
  { goal: "Career Growth", crystals: "Tiger Eye, Carnelian, Citrine", msg: "Hello OM Shanti Jewellers, I would like crystal guidance for Career Growth." },
  { goal: "Study & Concentration", crystals: "Fluorite, Sodalite, Clear Quartz", msg: "Hello OM Shanti Jewellers, I would like crystal guidance for Study & Concentration." },
  { goal: "Love & Relationships", crystals: "Rose Quartz, Rhodonite, Garnet", msg: "Hello OM Shanti Jewellers, I would like crystal guidance for Love & Relationships." },
  { goal: "Spiritual Growth", crystals: "Amethyst, Selenite, Lapis Lazuli", msg: "Hello OM Shanti Jewellers, I would like crystal guidance for Spiritual Growth." },
  { goal: "Emotional Balance", crystals: "Moonstone, Amazonite, Rose Quartz", msg: "Hello OM Shanti Jewellers, I would like crystal guidance for Emotional Balance." },
];

export const Route = createFileRoute("/crystals")({
  head: () => ({
    meta: [
      { title: "Crystal Store in Jabalpur — Crystals & Gemstones | Om Shanti Jewellers" },
      { name: "description", content: "Authentic crystal store in Jabalpur — healing crystals, chakra sets, pyramids, towers and Vedic gemstones (Ruby, Pearl, Coral, Emerald, Sapphire)." },
      { property: "og:title", content: "Crystal Store in Jabalpur — Om Shanti Jewellers" },
      { property: "og:description", content: "Healing crystals, chakra sets and authentic Vedic gemstones in Jabalpur." },
      { property: "og:url", content: "/crystals" },
    ],
    links: [{ rel: "canonical", href: "/crystals" }],
  }),
  component: CrystalsPage,
});

function CrystalsPage() {
  return (
    <div data-cursor="crystal">
      <PageHero
        eyebrow="Energy & Healing"
        title="Crystals & Gemstones"
        subtitle="Hand-picked, authentic crystals and Vedic gemstones to support intention, balance and well-being."
        image={categoryImages.crystals}
      />

      {/* Crystal Guidance Flow — pick a goal */}
      <section className="container-page py-16">
        <div className="text-center">
          <div className="ornament mb-3 justify-center">Personalised Crystal Guidance</div>
          <h2 className="font-serif text-3xl text-primary md:text-4xl">What would you like to attract?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Tap a goal to chat with us on WhatsApp — we'll recommend the right crystals for you.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {crystalGoals.map((g) => (
            <a
              key={g.goal}
              href={whatsappLink(g.msg)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-md border border-border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
              <h3 className="font-serif text-xl text-primary">{g.goal}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{g.crystals}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                Chat on WhatsApp →
              </span>
            </a>
          ))}
        </div>
      </section>

      <CollectionGrid items={crystals} />

      <section className="border-t border-border/70 bg-accent/20">
        <div className="container-page pt-16 text-center">
          <div className="ornament mb-4">Navratna & Vedic Gemstones</div>
          <h2 className="text-4xl text-primary md:text-5xl">Authentic Gemstones</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Precious and semi-precious gemstones aligned with the nine planets — recommended after personal consultation.
          </p>
        </div>
      <CollectionGrid items={gemstones} />
      </section>
      <InstagramCTA page="crystals" />
    </div>
  );
}
