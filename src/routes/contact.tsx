import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Navigation, Phone } from "lucide-react";

import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { photos } from "@/content/images";
import { school } from "@/content/site";

const title = "Contact Us | Diligence Eagles International Academy";
const description =
  "Contact Diligence Eagles International Academy, Behind Assemblies of God Church, Ali Ashana, Dakwa, Abuja. Call or WhatsApp +234 703 897 8517.";

export const Route = createFileRoute("/contact")({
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
  component: ContactPage,
});

const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(school.mapQuery)}&z=15&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(school.mapQuery)}`;

function ContactPage() {
  const cards = [
    { icon: Phone, label: "Call us", value: school.phoneDisplay, href: school.phoneHref },
    { icon: WhatsAppIcon, label: "WhatsApp", value: "Chat with us", href: school.whatsappUrl },
    { icon: Mail, label: "Email", value: school.email, href: `mailto:${school.email}` },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="We Would Love to Hear From You"
        description="Whether you have a question about admissions or would like to arrange a visit, our team is ready to help."
        image={photos.primaryGroup}
      />

      <section className="bg-background py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow="Get in Touch" title="Speak to Our Team" align="left" />
            <ul className="mt-8 space-y-4">
              {cards.map((card) => (
                <li key={card.label}>
                  <a
                    href={card.href}
                    {...(card.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-1 hover:border-gold/60 hover:shadow-lift"
                  >
                    <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground transition-colors group-hover:bg-gold group-hover:text-gold-foreground">
                      <card.icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                        {card.label}
                      </span>
                      <span className="block truncate font-display text-lg text-foreground">{card.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl bg-navy p-7 text-navy-foreground">
              <h3 className="flex items-center gap-3 text-xl font-medium">
                <MapPin className="size-5 text-gold" aria-hidden /> School Address
              </h3>
              <address className="mt-4 not-italic leading-relaxed text-navy-foreground/80">
                <span className="block font-semibold text-navy-foreground">{school.name}</span>
                {school.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <Button asChild variant="gold" className="mt-6 h-11 rounded-full px-6">
                <a href={mapLink} target="_blank" rel="noreferrer">
                  <Navigation /> Get Directions
                </a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl border border-border bg-card p-6 shadow-lift sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Contact Form</p>
              <h2 className="mt-3 text-3xl font-medium text-foreground sm:text-4xl">Send Us a Message</h2>
              <p className="mt-3 text-muted-foreground">Fill in the form and we will get back to you.</p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-label="Map" className="bg-secondary pb-20 sm:pb-28">
        <div className="container-x">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-border shadow-lift">
              <iframe
                title={`Map showing ${school.name} in Dakwa, Abuja`}
                src={mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[26rem] w-full border-0 sm:h-[32rem]"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-royal py-16 text-center text-navy-foreground">
        <div className="container-x">
          <h2 className="text-3xl font-medium sm:text-4xl">Need a quick answer?</h2>
          <p className="mx-auto mt-3 max-w-lg text-navy-foreground/80">
            Message us on WhatsApp or give us a call. We are happy to help.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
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
      </section>
    </>
  );
}
