import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { LogOut, ShieldAlert } from "lucide-react";

import { AdminPanels } from "@/components/site/admin/AdminPanels";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Admin | Diligence Eagles International Academy" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const { user } = Route.useRouteContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // The database decides who is an admin; this only chooses what to show.
  const role = useQuery({
    queryKey: ["is-admin", user.id],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("has_role", { _user_id: user.id, _role: "admin" });
      if (error) throw new Error(error.message);
      return data === true;
    },
  });

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  }

  return (
    <section className="bg-secondary py-12 sm:py-16">
      <div className="container-x max-w-5xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Admin</p>
            <h1 className="mt-2 text-3xl font-medium text-foreground sm:text-4xl">Manage Website Content</h1>
            <p className="mt-2 truncate text-sm text-muted-foreground">Signed in as {user.email}</p>
          </div>
          <Button variant="outline" className="shrink-0 self-start rounded-full sm:self-auto" onClick={() => void signOut()}>
            <LogOut /> Sign out
          </Button>
        </div>

        <div className="mt-8">
          {role.isPending ? (
            <p className="text-muted-foreground">Checking your access…</p>
          ) : role.data ? (
            <AdminPanels />
          ) : (
            <div role="alert" className="rounded-2xl border border-border bg-card p-8 text-center shadow-soft">
              <ShieldAlert className="mx-auto size-10 text-destructive" aria-hidden />
              <h2 className="mt-4 text-2xl font-medium text-foreground">No admin access</h2>
              <p className="mx-auto mt-2 max-w-md text-muted-foreground">
                {role.isError
                  ? "Your access could not be checked. Please reload the page."
                  : "This account cannot manage the website. Please sign in with the school's admin account."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
