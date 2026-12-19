// Browser-side actions for the Admin area. The database only accepts them from the admin account.
import { supabase } from "@/integrations/supabase/client";

import { slugify } from "./admin.schema";
import type { GalleryItem, NewsPost } from "./content";

const BUCKET = "site-photos";
const MAX_SIDE = 1600;

function fail(message: string): never {
  throw new Error(
    /row-level security|permission denied|unauthorized/i.test(message)
      ? "Only the school's admin account can make this change."
      : message,
  );
}

/** Shrinks a photo to a web-friendly size and uploads it. */
async function uploadPhoto(file: File, folder: "gallery" | "news") {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw new Error("Please choose a JPG, PNG or WebP photo.");
  }
  if (file.size > 20 * 1024 * 1024) throw new Error("That photo is too large. Please choose one under 20 MB.");

  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
  if (!blob) throw new Error("That photo could not be read. Please try another one.");

  const path = `${folder}/${crypto.randomUUID()}.jpg`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, blob, { contentType: "image/jpeg" });
  if (error) fail(error.message);
  return { path, url: `/api/public/photos/${path}`, width, height };
}

async function removeFile(path: string | null) {
  if (!path) return;
  const { error } = await supabase.storage.from(BUCKET).remove([path]);
  if (error) console.error("photo file was not removed", error.message);
}

export async function addPhoto(input: { file: File; caption: string; category: string }) {
  const up = await uploadPhoto(input.file, "gallery");
  const { error } = await supabase.from("gallery_photos").insert({
    image_url: up.url,
    storage_path: up.path,
    alt: input.caption,
    caption: input.caption,
    category: input.category,
    width: up.width,
    height: up.height,
  });
  if (error) {
    await removeFile(up.path);
    fail(error.message);
  }
}

export async function removePhoto(item: Pick<GalleryItem, "id" | "storagePath">) {
  const { data, error } = await supabase.from("gallery_photos").delete().eq("id", item.id).select("id");
  if (error) fail(error.message);
  if (!data?.length) fail("permission denied");
  await removeFile(item.storagePath);
}

export async function addNews(input: {
  title: string;
  category: string;
  date: string;
  excerpt: string;
  body: string;
  file: File | null;
}) {
  const up = input.file ? await uploadPhoto(input.file, "news") : null;
  const row = {
    title: input.title,
    category: input.category,
    published_on: input.date,
    excerpt: input.excerpt,
    body: input.body,
    image_url: up?.url ?? null,
    image_alt: up ? input.title : "",
    storage_path: up?.path ?? null,
  };
  const slug = slugify(input.title);
  let { error } = await supabase.from("news_posts").insert({ ...row, slug });
  if (error?.code === "23505") {
    // A post with this title already exists: make the address unique.
    ({ error } = await supabase.from("news_posts").insert({ ...row, slug: `${slug}-${Date.now().toString(36)}` }));
  }
  if (error) {
    await removeFile(up?.path ?? null);
    fail(error.message);
  }
}

export async function removeNews(post: Pick<NewsPost, "id" | "storagePath">) {
  const { data, error } = await supabase.from("news_posts").delete().eq("id", post.id).select("id");
  if (error) fail(error.message);
  if (!data?.length) fail("permission denied");
  await removeFile(post.storagePath);
}

export async function addEvent(input: { title: string; when: string; description: string }) {
  const { error } = await supabase
    .from("school_events")
    .insert({ title: input.title, when_text: input.when, description: input.description, sort_order: 100 });
  if (error) fail(error.message);
}

export async function removeEvent(id: string) {
  const { data, error } = await supabase.from("school_events").delete().eq("id", id).select("id");
  if (error) fail(error.message);
  if (!data?.length) fail("permission denied");
}

export async function addTestimonial(input: { quote: string; author: string; focus: string }) {
  const { error } = await supabase.from("testimonials").insert({ ...input, sort_order: 100 });
  if (error) fail(error.message);
}

export async function removeTestimonial(id: string) {
  const { data, error } = await supabase.from("testimonials").delete().eq("id", id).select("id");
  if (error) fail(error.message);
  if (!data?.length) fail("permission denied");
}
