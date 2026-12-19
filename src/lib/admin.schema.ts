import { z } from "zod";

import { galleryCategories } from "@/content/images";
import { newsCategories } from "@/content/site";

// Rules for what the admin can add from the Admin area.
export const photoSchema = z.object({
  caption: z.string().trim().min(2, "Please write a short caption").max(120, "Caption is too long"),
  category: z.enum(galleryCategories, "Please choose a category"),
});

export const newsSchema = z.object({
  title: z.string().trim().min(3, "Please enter a title").max(150, "Title is too long"),
  category: z.enum(newsCategories, "Please choose a category"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a date"),
  excerpt: z.string().trim().min(10, "Please write a short summary").max(300, "Summary is too long"),
  body: z.string().trim().min(20, "Please write the full post").max(8000, "The post is too long"),
});

export const eventSchema = z.object({
  title: z.string().trim().min(3, "Please enter the event name").max(120, "Event name is too long"),
  when: z.string().trim().min(2, "Please say when it happens").max(80, "Date text is too long"),
  description: z.string().trim().max(400, "Description is too long"),
});

export const testimonialSchema = z.object({
  quote: z.string().trim().min(10, "Please enter what was said").max(500, "Testimonial is too long"),
  author: z.string().trim().min(2, "Please say who said it").max(100, "Name is too long"),
  focus: z.string().trim().max(60, "Topic is too long"),
});

export const passwordSchema = z.string().min(8, "Use at least 8 characters").max(72, "Password is too long");

/** "Open Day 2027!" -> "open-day-2027" */
export function slugify(title: string) {
  const slug = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");
  return slug || "post";
}
