import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, CheckCircle2 } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { HeroSlider } from "@/components/site/HeroSlider";
import { Reveal } from "@/components/site/Reveal";
import { PageError, PageMissing } from "@/components/site/RouteStates";
import { GuidingCards, NewsCard, WhyChooseUs } from "@/components/site/Sections";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Testimonials } from "@/components/site/Testimonials";
import { Button } from "@/components/ui/button";
import { photos } from "@/content/images";
import { about, programmes, school } from "@/content/site";
import { siteContentQuery } from "@/lib/content";

const title = "Diligence Eagles International Academy | Raising Future Leaders in Dakwa, Abuja";
const description =
  "Diligence Eagles International Academy, Dakwa, Abuja provides world-class education from Creche to Senior Secondary in a nurturing environment. Apply for admission today.";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "School",
          name: school.name,
          slogan: school.motto,
          telephone: "+2347038978517",
          email: school.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Behind Assemblies of God Church, Ali Ashana, Dakwa",
            addressLocality: "Abuja",
            addressCountry: "NG",
          },
        }),
      },
    ],
  }),
  component: Index,
  errorComponent: PageError,
  notFoundComponent: PageMissing,
});

function Index() {
  const { data: content } = useSuspenseQuery(siteContentQuery);
  return (
    <>
      <HeroSlider />

      {/* About */}
      <section className="bg-background py-20 sm:py-28">
        <div className="container-x">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative">
              <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl border-2 border-gold/60 sm:-left-6 sm:-top-6" aria-hidden />
              <div className="relative overflow-hidden rounded-3xl shadow-lift">
                <img
                  src={photos.schoolCommunity.src}
                  alt={photos.schoolCommunity.alt}
                  width={photos.schoolCommunity.width}
                  height={photos.schoolCommunity.height}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="relative mx-4 -mt-10 rounded-2xl bg-primary p-6 text-primary-foreground shadow-lift sm:absolute sm:-bottom-8 sm:-right-6 sm:mx-0 sm:mt-0 sm:max-w-[17rem]">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-gold">Our Motto</p>
                <p className="mt-2 font-display text-lg italic leading-snug">“{school.motto}”</p>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <SectionHeading eyebrow="Welcome" title={about.title} align="left" />
              <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">{about.intro}</p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {["Academic excellence", "Leadership", "Creativity", "Character", "Lifelong learning", "A caring community"].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-3 font-semibold text-foreground">
                      <CheckCircle2 className="size-5 shrink-0 text-gold" aria-hidden />
                      {item}
                    </li>
                  ),
                )}
              </ul>
              <Button asChild variant="royal" size="xl" className="mt-9">
                <Link to="/about">
                  More About Our School <ArrowRight />
                </Link>
              </Button>
            </Reveal>
          </div>

          <div className="mt-24 sm:mt-32">
            <GuidingCards />
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* Programmes */}
      <section className="bg-background py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Academic Programmes"
              title="A Complete Journey, From First Steps to Graduation"
              description="Five carefully connected stages, each one building on the last."
            />
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {programmes.map((p, i) => (
              <Reveal key={p.id} delay={i * 80} className="h-full">
                <Link
                  to="/academics"
                  hash={p.id}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-navy p-7 text-navy-foreground transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
                >
                  <span className="absolute -right-6 -top-6 font-display text-8xl text-navy-foreground/[0.06]" aria-hidden>
                    {i + 1}
                  </span>
                  <span className="grid size-12 place-items-center rounded-full bg-gold text-gold-foreground">
                    <p.icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-6 text-xl font-medium leading-snug">{p.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-foreground/70">{p.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold transition-all group-hover:gap-3">
                    Learn more <ArrowRight className="size-4" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="bg-secondary py-20 sm:py-28">
        <div className="container-x">
          <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Gallery"
              title="Life at Diligence Eagles"
              description="Moments of learning, friendship and discovery from our school community."
              align="left"
            />
            <Button asChild variant="outline" size="xl" className="shrink-0 border-primary/30 text-primary">
              <Link to="/gallery">
                View Full Gallery <ArrowRight />
              </Link>
            </Button>
          </Reveal>
          <Reveal delay={100} className="mt-12">
            <GalleryGrid items={content.gallery.slice(0, 6)} showFilters={false} />
          </Reveal>
        </div>
      </section>

      {/* News & events */}
      <section className="bg-background py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="News & Events"
              title="What's Happening at School"
              description="Announcements, upcoming events and stories from our classrooms."
            />
          </Reveal>
          <div className="mt-14 grid gap-8 lg:grid-cols-[2fr_1fr]">
            <div className="grid gap-6 sm:grid-cols-2">
              {content.news.slice(0, 2).map((post, i) => (
                <Reveal key={post.slug} delay={i * 100} className="h-full">
                  <NewsCard post={post} />
                </Reveal>
              ))}
            </div>
            <Reveal delay={200}>
              <aside className="h-full rounded-2xl bg-secondary p-7">
                <h3 className="flex items-center gap-3 text-xl font-medium text-foreground">
                  <CalendarDays className="size-5 text-gold" aria-hidden /> Upcoming Events
                </h3>
                {content.events.length === 0 && (
                  <p className="mt-5 text-sm text-muted-foreground">New dates will be announced soon.</p>
                )}
                <ul className="mt-5 divide-y divide-border">
                  {content.events.map((event) => (
                    <li key={event.id} className="py-4">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">{event.when}</p>
                      <p className="mt-1 font-display text-lg leading-snug text-foreground">{event.title}</p>
                    </li>
                  ))}
                </ul>
                <Link to="/news" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary transition-all hover:gap-3">
                  All news & events <ArrowRight className="size-4" aria-hidden />
                </Link>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      <Testimonials items={content.testimonials} />
      <CtaBand />
    </>
  );
}
