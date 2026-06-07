import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CollectionGrid } from "@/components/site/CollectionGrid";
import { InstagramCTA } from "@/components/site/InstagramCTA";
import { jewellery, categoryImages } from "@/content/collections";

export const Route = createFileRoute("/jewellery")({
  head: () => ({
    meta: [
      { title: "Gold Jewellery in Jabalpur — Om Shanti Jewellers" },
      { name: "description", content: "Gold jewellery in Jabalpur — hallmarked 22k rings, chains, mangalsutra, pendants, earrings, bangles, bracelets, bridal sets and men's jewellery." },
      { property: "og:title", content: "Gold Jewellery in Jabalpur — Om Shanti Jewellers" },
      { property: "og:description", content: "Hallmarked gold rings, chains, bridal sets, men's & children's jewellery in Jabalpur." },
      { property: "og:url", content: "/jewellery" },
    ],
    links: [{ rel: "canonical", href: "/jewellery" }],
  }),
  component: () => (
    <div data-cursor="gold">
      <PageHero
        eyebrow="Gold Jewellery"
        title="Gold Jewellery"
        subtitle="Traditional and contemporary gold jewellery — hallmarked, weight-certified, and handcrafted by master artisans."
        image={categoryImages.jewellery}
      />
      <CollectionGrid items={jewellery} />
      <InstagramCTA page="jewellery" />
    </div>
  ),
});
