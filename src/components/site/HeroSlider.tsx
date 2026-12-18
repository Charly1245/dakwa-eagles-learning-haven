import { Link } from "@tanstack/react-router";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { hero, school } from "@/content/site";
import { cn } from "@/lib/utils";

export function HeroSlider() {
  const slides = hero.slides;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6500);
    return () => clearInterval(id);
  }, [playing, slides.length]);

  return (
    <section
      aria-label="Welcome"
      className="relative isolate flex min-h-[min(calc(100svh-7rem),58rem)] items-end overflow-hidden bg-navy text-navy-foreground lg:items-center"
    >
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          aria-hidden={i !== index}
          className={cn(
            "absolute inset-0 -z-20 transition-opacity duration-[1400ms] ease-out",
            i === index ? "opacity-100" : "opacity-0",
          )}
        >
          <img
            src={slide.src}
            alt={i === index ? slide.alt : ""}
            width={slide.width}
            height={slide.height}
            {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
            className={cn("size-full object-cover object-[center_35%]", i === index && "hero-zoom")}
          />
        </div>
      ))}
      <div
        className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/75 to-navy/25 lg:bg-linear-to-r lg:from-navy lg:via-navy/80 lg:to-navy/10"
        aria-hidden
      />

      <div className="container-x w-full pb-28 pt-40 lg:py-32">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-3 rounded-full border border-gold/40 bg-navy/40 px-4 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden />
            {school.location}
          </p>
          <h1 className="mt-6 text-[2.5rem] font-medium leading-[1.06] text-balance sm:text-6xl lg:text-7xl">
            Raising Future Leaders Through{" "}
            <em className="font-normal text-gold">Excellence, Character</em> and Innovation
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-foreground/85 sm:text-lg">
            {hero.subheadline}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="gold" size="xl">
              <Link to="/admissions" hash="apply">
                Apply for Admission <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="onDark" size="xl">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <div className="container-x flex items-center justify-between gap-4 pb-7 pr-24">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="grid size-9 cursor-pointer place-items-center rounded-full border border-navy-foreground/40 text-navy-foreground transition-colors hover:border-gold hover:text-gold"
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
              <span className="sr-only">{playing ? "Pause slideshow" : "Play slideshow"}</span>
            </button>
            <div className="flex gap-2">
              {slides.map((slide, i) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => {
                    setIndex(i);
                    setPlaying(false);
                  }}
                  aria-label={`Show photo ${i + 1} of ${slides.length}`}
                  aria-current={i === index}
                  className="flex h-9 cursor-pointer items-center"
                >
                  <span
                    className={cn(
                      "block h-1 rounded-full transition-all duration-500",
                      i === index ? "w-10 bg-gold" : "w-5 bg-navy-foreground/40",
                    )}
                  />
                </button>
              ))}
            </div>
          </div>
          <p className="hidden font-display text-sm italic text-navy-foreground/80 sm:block">
            “{school.motto}”
          </p>
        </div>
      </div>
    </section>
  );
}
