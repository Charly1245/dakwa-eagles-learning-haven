import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, FileCheck2, Phone } from "lucide-react";

import { AdmissionForm } from "@/components/site/AdmissionForm";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { photos } from "@/content/images";
import { admissions, school } from "@/content/site";

const title = "Admissions | Diligence Eagles International Academy";
const description =
  "Apply to Diligence Eagles International Academy, Dakwa, Abuja. See our admission process and requirements, and complete the online application form.";

export const Route = createFileRoute("/admissions")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdmissionsPage,
});

function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title={admissions.headline}
        description={admissions.intro}
        image={photos.nurseryGroup}
      />

      <section className="bg-background py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Admission Process"
              title="Five Simple Steps to Joining Us"
              description="We keep the process clear and friendly, and we are here to help at every step."
            />
          </Reveal>
          <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {admissions.process.map((step, i) => (
              <Reveal key={step.title} delay={i * 90} className="h-full">
                <li className="relative h-full list-none rounded-2xl border border-border bg-card p-7 shadow-soft">
                  <span className="grid size-12 place-items-center rounded-full bg-primary font-display text-lg text-primary-foreground ring-4 ring-gold/30">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-medium leading-snug text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <div className="mt-10 text-center">
            <Button asChild variant="gold" size="xl">
              <a href="#apply">
                Start Your Application <ArrowDown />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionHeading eyebrow="Requirements" title="What You Will Need" align="left" />
              <ul className="mt-8 space-y-4">
                {admissions.requirements.map((item) => (
                  <li key={item} className="flex gap-3 text-foreground">
                    <FileCheck2 className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-10 rounded-2xl bg-navy p-7 text-navy-foreground">
                <p className="font-display text-xl">Prefer to talk to us?</p>
                <p className="mt-2 text-sm text-navy-foreground/75">
                  Our admissions team is happy to guide you through your application.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <Button asChild variant="gold" size="xl">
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

          <Reveal delay={120}>
            <div id="apply" className="rounded-3xl border border-border bg-card p-6 shadow-lift sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Application Form</p>
              <h2 className="mt-3 text-3xl font-medium text-foreground sm:text-4xl">Apply for Admission</h2>
              <p className="mt-3 text-muted-foreground">
                Complete the form below and our admissions team will be in touch.
              </p>
              <div className="mt-8">
                <AdmissionForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
