import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";

import type { SiteContent } from "./content";

function publicClient() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Backend is not configured");
  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      // Opaque sb_ keys are not JWTs: send only apikey.
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

export async function fetchSiteContent(): Promise<SiteContent> {
  const db = publicClient();
  const [gallery, news, events, testimonials] = await Promise.all([
    db
      .from("gallery_photos")
      .select("id, image_url, storage_path, alt, caption, category, width, height")
      .order("created_at", { ascending: false })
      .order("sort_order")
      .order("id")
      .limit(500),
    db
      .from("news_posts")
      .select("id, slug, title, category, published_on, excerpt, body, image_url, image_alt, storage_path")
      .order("published_on", { ascending: false })
      .order("created_at", { ascending: false })
      .order("id")
      .limit(200),
    db.from("school_events").select("id, title, when_text, description").order("sort_order").order("created_at").order("id").limit(100),
    db.from("testimonials").select("id, quote, author, focus").order("sort_order").order("created_at").order("id").limit(100),
  ]);
  for (const r of [gallery, news, events, testimonials]) {
    if (r.error) console.error("site content read failed", r.error.message);
  }

  return {
    gallery: (gallery.data ?? []).map((p) => ({
      id: p.id,
      src: p.image_url,
      alt: p.alt,
      width: p.width,
      height: p.height,
      caption: p.caption,
      category: p.category,
      storagePath: p.storage_path,
    })),
    news: (news.data ?? []).map((n) => ({
      id: n.id,
      slug: n.slug,
      title: n.title,
      category: n.category,
      date: n.published_on,
      excerpt: n.excerpt,
      body: n.body
        .split(/\n\s*\n/)
        .map((s) => s.trim())
        .filter(Boolean),
      image: n.image_url ? { src: n.image_url, alt: n.image_alt } : null,
      storagePath: n.storage_path,
    })),
    events: (events.data ?? []).map((e) => ({ id: e.id, title: e.title, when: e.when_text, description: e.description })),
    testimonials: (testimonials.data ?? []).map((t) => ({ id: t.id, quote: t.quote, author: t.author, focus: t.focus })),
  };
}
