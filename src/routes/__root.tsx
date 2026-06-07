import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { CustomCursor } from "@/components/site/CustomCursor";
import { site } from "@/content/site";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => {
    const meta: Array<Record<string, string>> = [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Om Shanti Jewellers — Jewellery Shop in Jabalpur | Gold, Silver, Crystals & Astrology" },
      { name: "description", content: "Trusted jewellery shop in Jabalpur — hallmarked gold jewellery, pure silver articles, healing crystals, Vedic gemstones, Kundali analysis and Vedic numerology." },
      { name: "keywords", content: site.seoKeywords.join(", ") },
      { name: "author", content: "Om Shanti Jewellers" },
      { property: "og:site_name", content: "Om Shanti Jewellers" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Om Shanti Jewellers — Jewellery Shop in Jabalpur" },
      { name: "twitter:title", content: "Om Shanti Jewellers — Jewellery Shop in Jabalpur" },
      { property: "og:description", content: "Gold jewellery, silver articles, crystals, gemstones and astrology services in Jabalpur." },
      { name: "twitter:description", content: "Gold jewellery, silver articles, crystals, gemstones and astrology services in Jabalpur." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/8f8bc5a4-c5c6-4ecf-94e2-e29f7c8ae3c4/id-preview-520b2a97--5c7fa592-07cc-4b6d-a2dc-3596b96d3555.lovable.app-1780823388050.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/8f8bc5a4-c5c6-4ecf-94e2-e29f7c8ae3c4/id-preview-520b2a97--5c7fa592-07cc-4b6d-a2dc-3596b96d3555.lovable.app-1780823388050.png" },
    ];
    // Google Search Console verification (set value in src/content/site.ts → analytics.googleSearchConsoleToken)
    if (site.analytics.googleSearchConsoleToken) {
      meta.push({ name: "google-site-verification", content: site.analytics.googleSearchConsoleToken });
    }

    const scripts: Array<Record<string, string>> = [];
    // Google Analytics (set value in src/content/site.ts → analytics.googleAnalyticsId)
    if (site.analytics.googleAnalyticsId) {
      scripts.push({
        src: `https://www.googletagmanager.com/gtag/js?id=${site.analytics.googleAnalyticsId}`,
        async: "true",
      });
      scripts.push({
        children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${site.analytics.googleAnalyticsId}');`,
      });
    }

    return {
      meta,
      links: [{ rel: "stylesheet", href: appCss }],
      scripts,
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <WhatsAppButton />
        <CustomCursor />
      </div>
    </QueryClientProvider>
  );
}
