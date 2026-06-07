import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { jewellery, silverArticles, crystals, gemstones } from "@/content/collections";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Om Shanti Jewellers" },
      { name: "description", content: "Browse our gallery of gold jewellery, silver articles, crystals and gemstones from Om Shanti Jewellers, Sadar, Jabalpur." },
      { property: "og:title", content: "Gallery — Om Shanti Jewellers" },
      { property: "og:description", content: "Photo gallery of gold, silver, crystals and gemstones." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const items = [...jewellery, ...silverArticles, ...crystals, ...gemstones].filter(
    (i) => i.image,
  );
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Gallery"
        subtitle="A curated look at our gold jewellery, silver articles, crystals and gemstones."
      />
      <div className="container-page py-16">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {items.map((i) => (
            <figure
              key={i.name}
              className="group overflow-hidden rounded-md border border-border bg-card"
            >
              <img
                src={i.image}
                alt={i.name}
                loading="lazy"
                width={800}
                height={800}
                className="aspect-square h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <figcaption className="border-t border-border p-3 text-center text-xs text-muted-foreground">
                {i.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </>
  );
}
