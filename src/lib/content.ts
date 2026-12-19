import { queryOptions } from "@tanstack/react-query";

import { getSiteContent } from "./content.functions";

// Content the school's admin adds and removes from the Admin area.
export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  category: string;
  storagePath: string | null;
};

export type NewsPost = {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string; // YYYY-MM-DD
  excerpt: string;
  body: string[];
  image: { src: string; alt: string } | null;
  storagePath: string | null;
};

export type SchoolEvent = { id: string; title: string; when: string; description: string };

export type Testimonial = { id: string; quote: string; author: string; focus: string };

export type SiteContent = {
  gallery: GalleryItem[];
  news: NewsPost[];
  events: SchoolEvent[];
  testimonials: Testimonial[];
};

export const siteContentQuery = queryOptions({
  queryKey: ["site-content"],
  queryFn: () => getSiteContent(),
  staleTime: 60_000,
});
