import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export function PageError({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <section className="container-x py-28 text-center">
      <h1 className="text-4xl font-medium text-foreground">This page could not be loaded</h1>
      <p className="mt-4 text-muted-foreground">Please check your connection and try again.</p>
      <Button
        variant="royal"
        className="mt-8 rounded-full"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Try again
      </Button>
    </section>
  );
}

export function PageMissing() {
  return (
    <section className="container-x py-28 text-center">
      <h1 className="text-4xl font-medium text-foreground">Page not found</h1>
      <Button asChild variant="royal" className="mt-8 rounded-full">
        <Link to="/">Go to the home page</Link>
      </Button>
    </section>
  );
}
