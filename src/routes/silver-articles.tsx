import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CollectionGrid } from "@/components/site/CollectionGrid";
import { InstagramCTA } from "@/components/site/InstagramCTA";
import { silverArticles, categoryImages } from "@/content/collections";

export const Route = createFileRoute("/silver-articles")({
  head: () => ({
    meta: [
      { title: "Silver Articles in Jabalpur — Om Shanti Jewellers" },
      { name: "description", content: "Silver articles in Jabalpur — pure 999 silver glasses, bowls, plates, pooja items, idols, kalash, coins, gift articles and dinner sets." },
      { property: "og:title", content: "Silver Articles in Jabalpur — Om Shanti Jewellers" },
      { property: "og:description", content: "Pure silver pooja items, idols, coins, gifts, dinner sets and jewellery in Jabalpur." },
      { property: "og:url", content: "/silver-articles" },
    ],
    links: [{ rel: "canonical", href: "/silver-articles" }],
  }),
  component: () => (
    <div data-cursor="silver">
      <PageHero
        eyebrow="Pure 999 Silver"
        title="Silver Articles"
        subtitle="Heirloom-quality silver for worship, gifting, daily use, and dining."
        image={categoryImages.silver}
      />
      <CollectionGrid items={silverArticles} />
      <InstagramCTA page="silver-articles" />
    </div>
  ),
});
