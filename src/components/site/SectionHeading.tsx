import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p
        className={cn(
          "flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em]",
          align === "center" && "justify-center",
          tone === "dark" ? "text-gold" : "text-primary",
        )}
      >
        <span className="h-px w-8 bg-gold" aria-hidden />
        {eyebrow}
        {align === "center" && <span className="h-px w-8 bg-gold" aria-hidden />}
      </p>
      <h2
        className={cn(
          "mt-4 text-3xl font-medium leading-tight text-balance sm:text-4xl lg:text-[2.75rem]",
          tone === "dark" ? "text-navy-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            tone === "dark" ? "text-navy-foreground/75" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
