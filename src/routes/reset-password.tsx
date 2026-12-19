import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { Field, inputClass } from "@/components/site/FormBits";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { passwordSchema } from "@/lib/admin.schema";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Choose a New Password | Diligence Eagles International Academy" },
      { name: "description", content: "Choose a new password for the school's admin account." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  // "checking" until the reset link in the address bar has been read.
  const [state, setState] = useState<"checking" | "ready" | "invalid">("checking");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => setState(data.session ? "ready" : "invalid"));
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    const checked = passwordSchema.safeParse(password);
    if (!checked.success) return setError(checked.error.issues[0]?.message ?? "Please choose a longer password.");
    setBusy(true);
    const { error: err } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (err) return setError(err.message);
    void navigate({ to: "/admin", replace: true });
  }

  return (
    <section className="bg-secondary py-16 sm:py-24">
      <div className="container-x max-w-md">
        <div className="rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-10">
          <h1 className="text-3xl font-medium text-foreground">Choose a New Password</h1>
          {state === "checking" && <p className="mt-4 text-muted-foreground">Checking your link…</p>}
          {state === "invalid" && (
            <>
              <p role="alert" className="mt-4 text-muted-foreground">
                This reset link is no longer valid. Please request a new one.
              </p>
              <Button asChild variant="royal" className="mt-6 rounded-full">
                <Link to="/auth">Back to sign in</Link>
              </Button>
            </>
          )}
          {state === "ready" && (
            <form onSubmit={(e) => void onSubmit(e)} className="mt-8 space-y-5" noValidate>
              <Field id="new-password" label="New password" error={error || undefined}>
                <Input
                  id="new-password"
                  type="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Button type="submit" variant="royal" size="xl" className="w-full" disabled={busy}>
                {busy ? "Saving…" : "Save new password"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
