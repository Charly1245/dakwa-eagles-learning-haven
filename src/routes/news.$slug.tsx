import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { formatDate } from "@/components/site/Sections";
import { Button } from "@/components/ui/button";
import { siteContentQuery } from "@/lib/content";

export const Route = createFileRoute("/news/$slug")({
  loader: async ({ params, context }) => {
    const content = await context.queryClient.ensureQueryData(siteContentQuery);
    const post = content.news.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { slug: post.slug, title: post.title, excerpt: post.excerpt };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "News | Diligence Eagles International Academy" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${loaderData.title} | Diligence Eagles International Academy`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.excerpt },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.excerpt },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: NewsPostPage,
  notFoundComponent: PostMissing,
  errorComponent: PostError,
});

function BackLink() {
  return (
    <Button asChild variant="outline" className="rounded-full">
      <Link to="/news">
        <ArrowLeft /> All news & events
      </Link>
    </Button>
  );
}

function PostMissing() {
  return (
    <section className="container-x py-28 text-center">
      <h1 className="text-4xl font-medium text-foreground">Post not found</h1>
      <p className="mt-4 text-muted-foreground">This news post may have been moved or removed.</p>
      <div className="mt-8">
        <BackLink />
      </div>
    </section>
  );
}

function PostError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <section className="container-x py-28 text-center">
      <h1 className="text-4xl font-medium text-foreground">This post could not be loaded</h1>
      <div className="mt-8">
        <BackLink />
      </div>
    </section>
  );
}

function NewsPostPage() {
  const { slug } = Route.useLoaderData();
  const { data: content } = useSuspenseQuery(siteContentQuery);
  const post = content.news.find((p) => p.slug === slug);
  if (!post) return <PostMissing />;

  return (
    <>
      <article>
        <header className="bg-navy text-navy-foreground">
          <div className="container-x max-w-4xl py-16 sm:py-24">
            <p className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-[0.18em] text-gold">
              <span className="rounded-full border border-gold/50 px-3 py-1">{post.category}</span>
              <span className="flex items-center gap-2 text-navy-foreground/70">
                <CalendarDays className="size-4" aria-hidden />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </span>
            </p>
            <h1 className="mt-6 text-4xl font-medium leading-tight text-balance sm:text-5xl">{post.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-navy-foreground/80">{post.excerpt}</p>
          </div>
        </header>
        <div className="container-x max-w-4xl py-14 sm:py-20">
          {post.image && (
            <img
              src={post.image.src}
              alt={post.image.alt}
              fetchPriority="high"
              className="-mt-24 mb-12 aspect-[16/10] max-h-[34rem] w-full rounded-3xl object-cover object-[center_30%] shadow-lift sm:-mt-32"
            />
          )}
          <div className="space-y-6 text-lg leading-relaxed text-foreground/85">
            {post.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-12 border-t border-border pt-8">
            <BackLink />
          </div>
        </div>
      </article>
      <div className="[&>section]:bg-secondary">
        <CtaBand />
      </div>
    </>
  );
}
