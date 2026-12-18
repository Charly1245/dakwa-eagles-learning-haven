import type { Photo } from "@/content/images";

/** Banner shown at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  image?: Photo;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-navy-foreground">
      {image && (
        <img
          src={image.src}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-10 size-full object-cover object-[center_30%] opacity-35"
        />
      )}
      <div
        className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/90 to-primary/60"
        aria-hidden
      />
      <div className="container-x py-20 sm:py-28">
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-gold">
          <span className="h-px w-8 bg-gold" aria-hidden />
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-3xl text-4xl font-medium leading-[1.1] text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-navy-foreground/80 sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
