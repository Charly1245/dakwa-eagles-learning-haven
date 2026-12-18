import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { photos } from "@/content/images";
import { beyondClassroom, programmes, school } from "@/content/site";
import { cn } from "@/lib/utils";

const title = "Academic Programmes | Diligence Eagles International Academy";
const description =
  "Explore our programmes: Creche, Nursery School, Primary School, Junior Secondary and Senior Secondary at Diligence Eagles International Academy, Dakwa, Abuja.";

export const Route = createFileRoute("/academics")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AcademicsPage,
});

function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Academic Programmes for Every Stage of Childhood"
        description="From the earliest years to the final year of secondary school, each stage is designed to stretch, support and inspire."
        image={photos.secondaryStudents}
      />

      <nav aria-label="Programmes" className="border-b border-border bg-background">
        <div className="container-x flex gap-2 overflow-x-auto py-4">
          {programmes.map((p) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className="flex shrink-0 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground/75 transition-colors hover:border-gold hover:text-primary"
            >
              <p.icon className="size-4 text-gold" aria-hidden />
              {p.name}
            </a>
          ))}
        </div>
      </nav>

      {programmes.map((p, i) => (
        <section
          key={p.id}
          id={p.id}
          className={cn("py-20 sm:py-24", i % 2 === 0 ? "bg-background" : "bg-secondary")}
        >
          <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className={cn(i % 2 === 1 && "lg:order-2")}>
              {p.image ? (
                <div className="relative">
                  <div className="overflow-hidden rounded-3xl shadow-lift">
                    <img
                      src={p.image.src}
                      alt={p.image.alt}
                      width={p.image.width}
                      height={p.image.height}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <span className="absolute -bottom-6 left-6 grid size-16 place-items-center rounded-2xl bg-gold text-gold-foreground shadow-lift">
                    <p.icon className="size-7" aria-hidden />
                  </span>
                </div>
              ) : (
                <div className="relative isolate flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-3xl bg-royal p-8 text-navy-foreground shadow-lift sm:p-10">
                  <p.icon className="absolute -right-8 -top-8 -z-10 size-64 text-navy-foreground/10" strokeWidth={1} aria-hidden />
                  <span className="grid size-16 place-items-center rounded-2xl bg-gold text-gold-foreground">
                    <p.icon className="size-7" aria-hidden />
                  </span>
                  <p className="mt-6 max-w-sm font-display text-2xl italic leading-snug sm:text-3xl">{p.summary}</p>
                </div>
              )}
            </Reveal>

            <Reveal delay={120}>
              <p className="font-display text-sm text-gold">Stage 0{i + 1}</p>
              <h2 className="mt-2 text-3xl font-medium text-foreground sm:text-4xl">{p.name}</h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{p.description}</p>
              <h3 className="mt-8 font-sans text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Learning objectives
              </h3>
              <ul className="mt-4 space-y-3">
                {p.objectives.map((objective) => (
                  <li key={objective} className="flex gap-3 text-foreground">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-soft text-primary">
                      <Check className="size-3" strokeWidth={3} aria-hidden />
                    </span>
                    {objective}
                  </li>
                ))}
              </ul>
              <Button asChild variant="royal" size="xl" className="mt-9">
                <Link to="/admissions" hash="apply">
                  Apply for {p.name} <ArrowRight />
                </Link>
              </Button>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="bg-navy py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Beyond the Classroom"
              title="Learning That Reaches Further"
              description={`At ${school.shortName}, education continues on the field, on stage and out in the world.`}
              tone="dark"
            />
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {beyondClassroom.map((item, i) => (
              <Reveal key={item.title} delay={i * 90} className="h-full">
                <div className="h-full rounded-2xl border border-navy-foreground/10 bg-navy-foreground/5 p-7 text-navy-foreground">
                  <item.icon className="size-7 text-gold" aria-hidden />
                  <h3 className="mt-5 text-xl font-medium">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-foreground/70">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
