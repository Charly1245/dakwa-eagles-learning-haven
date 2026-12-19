import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

import { crestUrl } from "@/content/images";
import { navLinks, programmes, school } from "@/content/site";

import { WhatsAppIcon } from "./WhatsAppIcon";

const footerLink = "text-navy-foreground/70 transition-colors hover:text-gold";
const socialButton =
  "grid size-10 place-items-center rounded-full border border-navy-foreground/20 text-navy-foreground/80 transition-colors hover:border-gold hover:text-gold";

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={crestUrl}
              alt=""
              loading="lazy"
              width={56}
              height={56}
              className="size-14 rounded-full object-cover ring-2 ring-gold/70"
            />
            <p className="font-display text-xl leading-tight">{school.name}</p>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-navy-foreground/70">
            {school.tagline}
          </p>
          <p className="mt-5 font-display text-base italic text-gold">“{school.motto}”</p>
          <div className="mt-6 flex gap-3">
            <a
              href={school.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with us on WhatsApp"
              className={socialButton}
            >
              <WhatsAppIcon className="size-[1.1rem]" />
            </a>
            {school.social.facebook && (
              <a href={school.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className={socialButton}>
                <Facebook className="size-[1.1rem]" />
              </a>
            )}
            {school.social.instagram && (
              <a href={school.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className={socialButton}>
                <Instagram className="size-[1.1rem]" />
              </a>
            )}
            <a href={school.phoneHref} aria-label="Call the school" className={socialButton}>
              <Phone className="size-[1.1rem]" />
            </a>
            <a href={`mailto:${school.email}`} aria-label="Email the school" className={socialButton}>
              <Mail className="size-[1.1rem]" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold">Quick Links</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={footerLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold">Admissions</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {programmes.map((p) => (
              <li key={p.id}>
                <Link to="/academics" hash={p.id} className={footerLink}>
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/admissions" hash="apply" className="font-semibold text-gold hover:underline">
                Apply for Admission →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm text-navy-foreground/75">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              <address className="not-italic leading-relaxed">
                {school.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              <a href={school.phoneHref} className="hover:text-gold">
                {school.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              <a href={`mailto:${school.email}`} className="break-all hover:text-gold">
                {school.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-foreground/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-navy-foreground/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {school.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-4">
            {school.location}
            <Link to="/admin" className="underline-offset-4 hover:text-gold hover:underline">
              Admin
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
