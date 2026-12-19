import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { NewsCard } from "@/components/site/Sections";
import { SectionHeading } from "@/components/site/SectionHeading";
import { PageError, PageMissing } from "@/components/site/RouteStates";
import { photos } from "@/content/images";
import { siteContentQuery } from "@/lib/content";

const title = "News & Events | Diligence Eagles International Academy";
const description =
  "Upcoming events, school announcements and academic achievements from Diligence Eagles International Academy, Dakwa, Abuja.";

export const Route = createFileRoute("/news/")({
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
  }),
  component: NewsPage,
  errorComponent: PageError,
  notFoundComponent: PageMissing,
});

function NewsPage() {
  const { data: content } = useSuspenseQuery(siteContentQuery);
  const posts = content.news;
  const upcomingEvents = content.events;

  return (
    <>
      <PageHero
        eyebrow="News & Events"
        title="Stories and Dates From Our School"
        description="Stay up to date with announcements, upcoming events and our pupils' achievements."
        image={photos.excursionPlayground}
      />

      <section className="bg-background py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Upcoming Events" title="Dates for Your Diary" align="left" />
          </Reveal>
          {upcomingEvents.length === 0 && (
            <p className="mt-8 text-muted-foreground">New dates will be announced soon.</p>
          )}
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {upcomingEvents.map((event, i) => (
              <Reveal key={event.id} delay={i * 100} className="h-full">
                <article className="flex h-full gap-5 rounded-2xl border border-border bg-card p-7 shadow-soft">
                  <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-primary text-gold">
                    <CalendarDays className="size-6" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">{event.when}</p>
                    <h3 className="mt-1 text-xl font-medium leading-snug text-foreground">{event.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{event.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Latest News"
              title="Announcements and Achievements"
              align="left"
            />
          </Reveal>
          {posts.length === 0 && <p className="mt-8 text-muted-foreground">News will be posted here soon.</p>}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 100} className="h-full">
                <NewsCard post={post} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand primary="contact" title="Have a Question for the School?" description="Get in touch and we will be glad to help." />
    </>
  );
}
