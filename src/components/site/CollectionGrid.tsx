import type { Collection } from "@/content/collections";
import { whatsappLink } from "@/content/site";

export function CollectionGrid({ items }: { items: Collection[] }) {
  return (
    <div className="container-page py-16">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.name}
            data-cursor={(item as { cursor?: string }).cursor}
            className="group relative overflow-hidden rounded-md border border-border bg-card transition-shadow hover:shadow-md"
          >
            {item.image && (
              <div className="aspect-square overflow-hidden bg-accent/20">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            )}
            <div className="p-7">
              <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-2xl text-primary">{item.name}</h3>
                {item.price && (
                  <span className="shrink-0 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-sm font-medium text-primary">
                    {item.price}
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              {item.price && (
                <a
                  href={whatsappLink(`Hello OM Shanti Jewellers, I would like to book ${item.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <svg viewBox="0 0 32 32" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M19.11 17.43c-.27-.14-1.61-.79-1.86-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.18-1.35-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.83-2.01-.22-.53-.45-.46-.61-.47l-.52-.01c-.18 0-.48.07-.73.34s-.95.93-.95 2.27c0 1.34.97 2.63 1.11 2.82.14.18 1.92 2.93 4.66 4.11.65.28 1.16.45 1.55.58.65.21 1.24.18 1.71.11.52-.08 1.61-.66 1.84-1.29.23-.63.23-1.17.16-1.29-.07-.11-.25-.18-.52-.32zM16 3C8.82 3 3 8.82 3 16c0 2.31.61 4.47 1.67 6.34L3 29l6.86-1.8A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.5c-2.07 0-4-.55-5.66-1.5l-.4-.24-4.07 1.07 1.09-3.97-.26-.41A10.46 10.46 0 0 1 5.5 16C5.5 10.2 10.2 5.5 16 5.5S26.5 10.2 26.5 16 21.8 26.5 16 26.5z" />
                  </svg>
                  Book Now on WhatsApp
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
