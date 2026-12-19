import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { CtaBand } from "@/components/site/CtaBand";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { PageError, PageMissing } from "@/components/site/RouteStates";
import { photos } from "@/content/images";
import { siteContentQuery } from "@/lib/content";

const title = "Gallery | Diligence Eagles International Academy";
const description =
  "Photos of campus life, school events, excursions and play at Diligence Eagles International Academy, Dakwa, Abuja.";

export const Route = createFileRoute("/gallery")({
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
  component: GalleryPage,
  errorComponent: PageError,
  notFoundComponent: PageMissing,
});

function GalleryPage() {
  const { data: content } = useSuspenseQuery(siteContentQuery);
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Moments That Make Our School"
        description="A look at everyday life at Diligence Eagles International Academy: in class, at events and out exploring."
        image={photos.schoolCommunity}
      />
      <section className="bg-secondary py-16 sm:py-24">
        <div className="container-x">
          <Reveal>
            <GalleryGrid items={content.gallery} />
          </Reveal>
        </div>
      </section>
      <CtaBand primary="contact" title="Picture Your Child Here" description="Arrange a visit and experience the warmth of our school community in person." />
    </>
  );
}
