import { CheckCircle2 } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-semibold text-foreground">
        {label}
        {optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

/** Hidden field that people never see; automated spam tends to fill it in. */
export function Trap(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="absolute -left-[9999px] size-px overflow-hidden" aria-hidden>
      <label>
        Leave this field empty
        <input type="text" tabIndex={-1} autoComplete="off" {...props} />
      </label>
    </div>
  );
}

export function FormSuccess({
  title,
  body,
  onReset,
}: {
  title: string;
  body: string;
  onReset: () => void;
}) {
  return (
    <div role="status" className="flex flex-col items-center px-4 py-12 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-gold-soft text-primary">
        <CheckCircle2 className="size-8" aria-hidden />
      </span>
      <h3 className="mt-6 text-2xl font-medium text-foreground">{title}</h3>
      <p className="mt-3 max-w-md text-muted-foreground">{body}</p>
      <Button type="button" variant="outline" className="mt-8 rounded-full" onClick={onReset}>
        Send another
      </Button>
    </div>
  );
}

export const inputClass = "h-12 rounded-lg bg-background px-4 text-base md:text-base";
