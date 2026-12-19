import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { galleryCategories } from "@/content/images";
import type { GalleryItem } from "@/lib/content";
import { cn } from "@/lib/utils";

const lightboxButton =
  "grid size-11 cursor-pointer place-items-center rounded-full bg-navy/80 text-navy-foreground backdrop-blur-sm transition-colors hover:bg-gold hover:text-gold-foreground";

/** Masonry photo wall with category filters and a full-screen viewer. */
export function GalleryGrid({
  items,
  showFilters = true,
}: {
  items: GalleryItem[];
  showFilters?: boolean;
}) {
  const [category, setCategory] = useState<string>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Only categories that have photos, in the school's preferred order.
  const known: readonly string[] = galleryCategories;
  const categories = [
    ...known.filter((c) => items.some((i) => i.category === c)),
    ...new Set(items.map((i) => i.category).filter((c) => !known.includes(c))),
  ];
  const visible = category === "All" ? items : items.filter((i) => i.category === category);
  const current = openIndex === null ? undefined : visible[openIndex];

  const step = useCallback(
    (delta: number) =>
      setOpenIndex((i) => (i === null ? i : (i + delta + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, step]);

  return (
    <div>
      {items.length === 0 && (
        <p className="rounded-2xl bg-background p-10 text-center text-muted-foreground">Photos are coming soon.</p>
      )}
      {showFilters && categories.length > 1 && (
        <div className="mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter photos">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={cn(
                "cursor-pointer rounded-full border px-5 py-2.5 text-sm font-semibold transition-all",
                category === c
                  ? "border-primary bg-primary text-primary-foreground shadow-soft"
                  : "border-border bg-background text-foreground/70 hover:border-gold hover:text-primary",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <div className="columns-2 gap-3 sm:gap-5 lg:columns-3">
        {visible.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setOpenIndex(i)}
            aria-label={`View photo: ${item.caption}`}
            className="group relative mb-3 block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-2xl bg-muted shadow-soft sm:mb-5"
          >
            <img
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              loading="lazy"
              className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
            <span
              className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100"
              aria-hidden
            />
            <span className="absolute inset-x-0 bottom-0 p-3 text-left sm:p-5">
              <span className="block text-[0.6rem] font-bold uppercase tracking-[0.18em] text-gold sm:text-[0.68rem]">
                {item.category}
              </span>
              <span className="mt-1 block font-display text-sm leading-snug text-navy-foreground sm:text-lg">
                {item.caption}
              </span>
            </span>
            <span className="absolute right-3 top-3 grid size-9 scale-75 place-items-center rounded-full bg-gold text-gold-foreground opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
              <Expand className="size-4" aria-hidden />
            </span>
          </button>
        ))}
      </div>

      <Dialog open={openIndex !== null} onOpenChange={(o) => !o && setOpenIndex(null)}>
        <DialogContent
          className="max-w-[min(96vw,64rem)] gap-0 border-0 bg-transparent p-0 shadow-none sm:max-w-[min(96vw,64rem)] [&>button]:hidden"
          data-testid="lightbox"
        >
          <DialogTitle className="sr-only">{current?.caption ?? "Photo"}</DialogTitle>
          <DialogDescription className="sr-only">{current?.alt ?? ""}</DialogDescription>
          {current && (
            <figure className="relative">
              <img
                src={current.src}
                alt={current.alt}
                className="mx-auto max-h-[80svh] w-auto max-w-full rounded-xl object-contain"
              />
              <figcaption className="mt-4 text-center text-navy-foreground">
                <span className="block text-[0.68rem] font-bold uppercase tracking-[0.2em] text-gold">
                  {current.category} · {(openIndex ?? 0) + 1} / {visible.length}
                </span>
                <span className="mt-1 block font-display text-lg">{current.caption}</span>
              </figcaption>
              <button
                type="button"
                onClick={() => setOpenIndex(null)}
                aria-label="Close photo"
                className={cn(lightboxButton, "absolute right-2 top-2")}
              >
                <X className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className={cn(lightboxButton, "absolute left-2 top-[45%] -translate-y-1/2")}
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className={cn(lightboxButton, "absolute right-2 top-[45%] -translate-y-1/2")}
              >
                <ChevronRight className="size-5" />
              </button>
            </figure>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
