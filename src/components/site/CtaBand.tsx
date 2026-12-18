import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { school } from "@/content/site";

import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** Call-to-action block encouraging parents to apply or get in touch. */
export function CtaBand({
  title = "Begin Your Child's Journey to Excellence Today",
  description = "Speak with our admissions team, arrange a visit or start your application online. We would love to meet your family.",
  primary = "apply",
}: {
  title?: string;
  description?: string;
  primary?: "apply" | "contact";
}) {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="container-x">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-3xl bg-royal px-6 py-14 text-center text-navy-foreground shadow-lift sm:px-14 sm:py-20">
            <div
              className="absolute -right-24 -top-24 -z-10 size-80 rounded-full border-[3rem] border-gold/15"
              aria-hidden
            />
            <div
              className="absolute -bottom-32 -left-20 -z-10 size-96 rounded-full border-[3rem] border-navy-foreground/5"
              aria-hidden
            />
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Admissions Open</p>
            <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-medium leading-tight text-balance sm:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-navy-foreground/80 sm:text-lg">
              {description}
            </p>
            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Button asChild variant="gold" size="xl">
                {primary === "apply" ? (
                  <Link to="/admissions" hash="apply">
                    Apply for Admission
                  </Link>
                ) : (
                  <Link to="/contact">Contact Us</Link>
                )}
              </Button>
              <Button asChild variant="onDark" size="xl">
                <a href={school.whatsappUrl} target="_blank" rel="noreferrer">
                  <WhatsAppIcon className="size-4" /> Chat on WhatsApp
                </a>
              </Button>
              <Button asChild variant="onDark" size="xl">
                <a href={school.phoneHref}>
                  <Phone /> {school.phoneDisplay}
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
