import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border/70 bg-gradient-to-b from-accent/40 to-background">
      <div className="container-page py-14 md:py-20">
        <div className={image ? "grid items-center gap-10 md:grid-cols-2" : "text-center"}>
          <div className={image ? "" : "mx-auto max-w-3xl"}>
            {eyebrow && <div className="ornament mb-5">{eyebrow}</div>}
            <h1 className="text-balance text-4xl text-primary md:text-6xl">{title}</h1>
            {subtitle && (
              <p className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">
                {subtitle}
              </p>
            )}
            {children && <div className="mt-8">{children}</div>}
          </div>
          {image && (
            <div className="relative">
              <div className="absolute -inset-3 -z-10 rounded-md bg-gold/20 blur-2xl" />
              <img
                src={image}
                alt={title}
                width={1024}
                height={1024}
                className="aspect-[4/3] w-full rounded-md border border-border object-cover shadow-lg"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
