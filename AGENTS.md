<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Fixed school content (details, mission, programmes) lives in `src/content/site.ts` and fixed page photos in `src/content/images.ts`; pages never hard-code it.
- Admin-managed content (gallery photos, news, events, testimonials) lives in Lovable Cloud tables and is read through the single `siteContentQuery` in `src/lib/content.ts`; invalidate that key after every admin change. Why: the admin adds and removes it from `/admin` without code changes.
- Admin writes run in the browser client (`src/lib/admin-content.ts`) and are enforced by RLS with `has_role(..., 'admin')`; never gate admin access in UI code alone. Rules for admin input live in `src/lib/admin.schema.ts`.
- Admin-uploaded photos go to the private `site-photos` bucket and are served by `/api/public/photos/$` (public buckets are blocked in this workspace).
- Site-specific building blocks live in `src/components/site/`; `src/components/ui/` stays generic shadcn.
- Form validation schemas live in `src/lib/forms.schema.ts` and are shared by the form components and the server functions in `src/lib/forms.functions.ts`. Why: one set of rules for browser and server.
