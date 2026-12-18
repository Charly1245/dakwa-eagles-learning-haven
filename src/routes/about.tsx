import { createFileRoute } from "@tanstack/react-router";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CoreValues, GuidingCards, WhyChooseUs } from "@/components/site/Sections";
import { SectionHeading } from "@/components/site/SectionHeading";
import { photos } from "@/content/images";
import { about, school } from "@/content/site";

const title = "About Us | Diligence Eagles International Academy";
const description =
  "Learn about Diligence Eagles International Academy in Dakwa, Abuja: our mission, vision, motto and the core values that shape every child's education.";

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A School Built on Diligence, Character and Care"
        description={school.tagline}
        image={photos.primaryGroup}
      />

      <section className="bg-background py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Who We Are" title={about.title} align="left" />
            <p className="mt-6 text-base leading-relaxed text-foreground sm:text-lg">{about.intro}</p>
            {about.more.map((paragraph) => (
              <p key={paragraph} className="mt-4 leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
            <blockquote className="mt-8 border-l-4 border-gold pl-5 font-display text-xl italic text-primary">
              “{school.motto}”
            </blockquote>
          </Reveal>
          <Reveal delay={120} className="grid grid-cols-2 gap-4">
            <img
              src={photos.secondaryStudents.src}
              alt={photos.secondaryStudents.alt}
              loading="lazy"
              className="col-span-2 aspect-[16/10] w-full rounded-2xl object-cover shadow-soft"
            />
            <img
              src={photos.excursionHorse.src}
              alt={photos.excursionHorse.alt}
              loading="lazy"
              className="aspect-square w-full rounded-2xl object-cover shadow-soft"
            />
            <img
              src={photos.nurseryGroup.src}
              alt={photos.nurseryGroup.alt}
              loading="lazy"
              className="aspect-square w-full rounded-2xl object-cover shadow-soft"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Our Purpose"
              title="Mission, Vision and Motto"
              description="The beliefs that guide every lesson, every day."
            />
          </Reveal>
          <div className="mt-14">
            <GuidingCards />
          </div>
          <Reveal className="mt-10">
            <CoreValues />
          </Reveal>
        </div>
      </section>

      <div className="[&>section]:bg-background">
        <WhyChooseUs />
      </div>
      <div className="[&>section]:bg-secondary">
        <CtaBand primary="contact" title="Come and See Our School for Yourself" description="We would be delighted to welcome you, show you around and answer every question you have." />
      </div>
    </>
  );
}
