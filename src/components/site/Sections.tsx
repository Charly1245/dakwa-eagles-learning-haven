import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays } from "lucide-react";

import { coreValues, guidingStatements, whyChooseUs } from "@/content/site";
import type { NewsPost } from "@/lib/content";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function GuidingCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {guidingStatements.map((item, i) => (
        <Reveal key={item.title} delay={i * 110} className="h-full">
          <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
            <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
            <span className="grid size-14 place-items-center rounded-xl bg-primary text-primary-foreground transition-colors duration-500 group-hover:bg-gold group-hover:text-gold-foreground">
              <item.icon className="size-6" aria-hidden />
            </span>
            <h3 className="mt-6 text-2xl font-medium text-foreground">{item.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function CoreValues() {
  return (
    <div className="rounded-3xl bg-royal p-8 text-navy-foreground shadow-lift sm:p-12">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">What we stand for</p>
          <h3 className="mt-3 text-3xl font-medium sm:text-4xl">Our Core Values</h3>
          <p className="mt-4 text-navy-foreground/75">
            Six simple commitments shape the way we teach, learn and live together.
          </p>
        </div>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((value, i) => (
            <li key={value.name} className="border-t border-navy-foreground/15 pt-4">
              <span className="font-display text-sm text-gold">0{i + 1}</span>
              <p className="mt-1 font-display text-xl">{value.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-navy-foreground/70">{value.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function WhyChooseUs() {
  return (
    <section className="bg-secondary py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="An Education Parents Can Trust"
            description="Everything we do is designed to help your child learn well, grow in character and feel at home."
          />
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 90} className="h-full">
              <article className="group h-full rounded-2xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/60 hover:bg-primary hover:shadow-lift">
                <span className="grid size-12 place-items-center rounded-full bg-gold-soft text-primary transition-colors duration-500 group-hover:bg-gold group-hover:text-gold-foreground">
                  <item.icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-medium leading-snug text-foreground transition-colors duration-500 group-hover:text-primary-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground transition-colors duration-500 group-hover:text-primary-foreground/75">
                  {item.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function NewsCard({ post }: { post: NewsPost }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
      {post.image && (
        <div className="aspect-[16/10] overflow-hidden bg-muted">
          <img
            src={post.image.src}
            alt={post.image.alt}
            loading="lazy"
            className="size-full object-cover object-[center_30%] transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-7">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-[0.16em] text-primary">
          <span className="rounded-full bg-gold-soft px-3 py-1">{post.category}</span>
          <span className="flex items-center gap-1.5 font-semibold normal-case tracking-normal text-muted-foreground">
            <CalendarDays className="size-3.5" aria-hidden />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </span>
        </p>
        <h3 className="mt-4 text-xl font-medium leading-snug text-foreground">
          <Link to="/news/$slug" params={{ slug: post.slug }} className="transition-colors hover:text-primary">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <Link
          to="/news/$slug"
          params={{ slug: post.slug }}
          aria-label={`Read more: ${post.title}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary transition-all hover:gap-3"
        >
          Read more <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
