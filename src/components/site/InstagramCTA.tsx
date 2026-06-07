import { site } from "@/content/site";

const instagramLabels: Record<string, string> = {
  jewellery: "for jewellery, silver articles, crystals, gemstones, astrology insights, and spiritual guidance",
  "silver-articles": "for jewellery, silver articles, crystals, gemstones, astrology insights, and spiritual guidance",
  crystals: "for jewellery, silver articles, crystals, gemstones, astrology insights, and spiritual guidance",
  astrology: "for jewellery, silver articles, crystals, gemstones, astrology insights, and spiritual guidance",
  index: "for jewellery, silver articles, crystals, gemstones, astrology insights, and spiritual guidance",
};

export function InstagramCTA({ page = "index" }: { page?: string }) {
  const label = instagramLabels[page] ?? instagramLabels.index;
  return (
    <section className="border-t border-border/70 bg-accent/20">
      <div className="container-page py-14 text-center">
        <div className="ornament mb-3 justify-center">@OM_SHANTI_JEWELLERS214</div>
        <h2 className="font-serif text-3xl text-primary md:text-4xl">
          Follow Us On Instagram
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
          {label}
        </p>
        <div className="mt-6">
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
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
            Follow @OM_SHANTI_JEWELLERS214
          </a>
        </div>
      </div>
    </section>
  );
}
