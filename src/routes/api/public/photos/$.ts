import { createFileRoute } from "@tanstack/react-router";

// Serves photos the admin uploaded for the gallery and news posts. These are public
// website images; nothing else is stored in this bucket.
const SAFE_PATH = /^(gallery|news)\/[0-9a-f-]{36}\.jpg$/;

export const Route = createFileRoute("/api/public/photos/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const path = params._splat ?? "";
        if (!SAFE_PATH.test(path)) return new Response("Not found", { status: 404 });
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin.storage.from("site-photos").download(path);
        if (error || !data) return new Response("Not found", { status: 404 });
        return new Response(data.stream(), {
          headers: {
            "content-type": "image/jpeg",
            "cache-control": "public, max-age=31536000, immutable",
          },
        });
      },
    },
  },
});
