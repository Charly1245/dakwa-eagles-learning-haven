import { ChevronLeft, ChevronRight, Pause, Play, Quote } from "lucide-react";
import { useEffect, useState } from "react";

import type { Testimonial } from "@/lib/content";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const control =
  "grid size-11 cursor-pointer place-items-center rounded-full border border-navy-foreground/25 text-navy-foreground transition-colors hover:border-gold hover:text-gold";

export function Testimonials({ items: testimonials }: { items: Testimonial[] }) {
  const [rawIndex, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const count = testimonials.length;
  const index = count ? rawIndex % count : 0;

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing || count < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 7000);
    return () => clearInterval(id);
  }, [playing, count]);

  const go = (step: number) => {
    setPlaying(false);
    setIndex((i) => (i + step + count) % count);
  };

  if (count === 0) return null;

  return (
    <section aria-label="What parents say" className="relative overflow-hidden bg-navy py-20 sm:py-28">
      <Quote
        className="absolute -left-6 top-10 size-64 text-navy-foreground/[0.04]"
        strokeWidth={1}
        aria-hidden
      />
      <div className="container-x">
        <Reveal>
          <SectionHeading eyebrow="Testimonials" title="What Our Parents Say" tone="dark" />
        </Reveal>

        <Reveal delay={120} className="mx-auto mt-12 max-w-3xl text-center">
          <div className="grid" aria-live={playing ? "off" : "polite"}>
            {testimonials.map((t, i) => (
              <figure
                key={t.id}
                aria-hidden={i !== index}
                className={cn(
                  "col-start-1 row-start-1 transition-all duration-700",
                  i === index ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0",
                )}
              >
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">{t.focus}</p>
                <blockquote className="mt-5 font-display text-2xl leading-snug text-navy-foreground text-balance sm:text-[2rem]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-7 text-sm font-semibold text-navy-foreground/70">
                  — {t.author}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-center gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className={control}>
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" onClick={() => setPlaying((p) => !p)} className={control}>
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
              <span className="sr-only">{playing ? "Pause testimonials" : "Play testimonials"}</span>
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className={control}>
              <ChevronRight className="size-5" />
            </button>
          </div>
          <p className="mt-4 text-xs text-navy-foreground/50">
            {index + 1} / {count}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
