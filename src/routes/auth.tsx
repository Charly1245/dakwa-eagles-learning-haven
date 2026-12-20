import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { MailCheck } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Field, inputClass } from "@/components/site/FormBits";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { school } from "@/content/site";
import { supabase } from "@/integrations/supabase/client";
import { passwordSchema } from "@/lib/admin.schema";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Admin Sign In | Diligence Eagles International Academy" },
      { name: "description", content: "Sign in for the school's website administrator." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AuthPage,
});

type Mode = "signin" | "signup" | "forgot";

const copy: Record<Mode, { title: string; intro: string; button: string }> = {
  signin: { title: "Admin Sign In", intro: "For the school's website administrator only.", button: "Sign in" },
  signup: {
    title: "Create the Admin Account",
    intro: "One-time setup. Use the admin email address and choose a password.",
    button: "Create account",
  },
  forgot: {
    title: "Reset Your Password",
    intro: "Enter the admin email and we will send a link to choose a new password.",
    button: "Send reset link",
  },
};

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState("");
  const [busy, setBusy] = useState(false);

  // Already signed in: go straight to the admin area.
  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) void navigate({ to: "/admin", replace: true });
    });
  }, [navigate]);

  function switchMode(next: Mode) {
    setMode(next);
    setError("");
    setSent("");
    setPassword("");
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    const address = email.trim().toLowerCase();
    if (!address) return setError("Please enter your email address.");

    setBusy(true);
    try {
      if (mode === "signin") {
        const { error: err } = await supabase.auth.signInWithPassword({ email: address, password });
        if (err) {
          return setError(
            /confirm/i.test(err.message)
              ? "Please confirm your email first: open the link we sent to your inbox."
              : "The email or password is incorrect.",
          );
        }
        void navigate({ to: "/admin", replace: true });
      } else if (mode === "signup") {
        if (address !== school.adminEmail) return setError("Only the school's admin email can create an account.");
        const checked = passwordSchema.safeParse(password);
        if (!checked.success) return setError(checked.error.issues[0]?.message ?? "Please choose a longer password.");
        const { data, error: err } = await supabase.auth.signUp({
          email: address,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (err) return setError(err.message);
        if (data.session) return void navigate({ to: "/admin", replace: true });
        setSent("Check your inbox and open the confirmation link. Then come back here and sign in.");
      } else {
        const { error: err } = await supabase.auth.resetPasswordForEmail(address, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (err) return setError(err.message);
        setSent("If that email has an account, a reset link is on its way.");
      }
    } finally {
      setBusy(false);
    }
  }

  const text = copy[mode];

  return (
    <section className="bg-secondary py-16 sm:py-24">
      <div className="container-x max-w-md">
        <div className="rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Staff only</p>
          <h1 className="mt-2 text-3xl font-medium text-foreground">{text.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{text.intro}</p>

          {sent ? (
            <div role="status" className="mt-8 rounded-2xl bg-gold-soft p-6 text-center">
              <MailCheck className="mx-auto size-8 text-primary" aria-hidden />
              <p className="mt-3 font-medium text-foreground">{sent}</p>
            </div>
          ) : (
            <form onSubmit={(e) => void onSubmit(e)} className="mt-8 space-y-5" noValidate>
              <Field id="auth-email" label="Email">
                <Input
                  id="auth-email"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </Field>
              {mode !== "forgot" && (
                <Field id="auth-password" label="Password">
                  <Input
                    id="auth-password"
                    type="password"
                    autoComplete={mode === "signup" ? "new-password" : "current-password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputClass}
                  />
                </Field>
              )}
              {error && (
                <p role="alert" className="text-sm font-medium text-destructive">
                  {error}
                </p>
              )}
              <Button type="submit" variant="royal" size="xl" className="w-full" disabled={busy}>
                {busy ? "Please wait…" : text.button}
              </Button>
            </form>
          )}

          <div className="mt-6 flex flex-col items-start gap-2 text-sm">
            {mode !== "signin" && (
              <button type="button" className="cursor-pointer font-semibold text-primary hover:underline" onClick={() => switchMode("signin")}>
                Back to sign in
              </button>
            )}
            {mode === "signin" && (
              <>
                <button type="button" className="cursor-pointer font-semibold text-primary hover:underline" onClick={() => switchMode("forgot")}>
                  Forgot password?
                </button>
                <button type="button" className="cursor-pointer font-semibold text-primary hover:underline" onClick={() => switchMode("signup")}>
                  First time? Create the admin account
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
