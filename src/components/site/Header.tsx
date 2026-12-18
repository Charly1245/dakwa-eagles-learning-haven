import { Link } from "@tanstack/react-router";
import { MapPin, Menu, Phone } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { crestUrl } from "@/content/images";
import { navLinks, school } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-navy text-navy-foreground">
        <div className="container-x flex h-10 items-center justify-between gap-4 text-xs">
          <p className="hidden min-w-0 items-center gap-2 truncate text-navy-foreground/80 md:flex">
            <MapPin className="size-3.5 shrink-0 text-gold" aria-hidden />
            {school.addressLines.join(" ")}
          </p>
          <p className="truncate font-display italic text-gold md:hidden">“{school.motto}”</p>
          <a
            href={school.phoneHref}
            className="flex shrink-0 items-center gap-2 font-semibold transition-colors hover:text-gold"
          >
            <Phone className="size-3.5 text-gold" aria-hidden />
            {school.phoneDisplay}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
          <Link to="/" className="flex min-w-0 items-center gap-3" aria-label={`${school.name} home`}>
            <img
              src={crestUrl}
              alt=""
              width={52}
              height={52}
              className="size-12 shrink-0 rounded-full object-cover ring-2 ring-gold/70 sm:size-13"
            />
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display text-lg font-semibold text-primary sm:text-xl">
                {school.shortName}
              </span>
              <span className="block truncate text-[0.62rem] font-bold uppercase tracking-[0.2em] text-muted-foreground sm:text-[0.68rem]">
                International Academy
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="relative rounded-md px-3 py-2 text-sm font-semibold text-foreground/75 transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:text-primary hover:after:scale-x-100"
                activeProps={{ className: "text-primary after:scale-x-100" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Button asChild variant="gold" className="hidden h-11 rounded-full px-6 sm:inline-flex">
              <Link to="/admissions">Apply Now</Link>
            </Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon-lg" className="xl:hidden" aria-label="Open menu">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[86vw] max-w-sm bg-navy p-0 text-navy-foreground">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <div className="flex h-full flex-col p-7">
                  <p className="font-display text-xl text-gold">{school.shortName}</p>
                  <nav className="mt-8 flex flex-col" aria-label="Mobile">
                    {navLinks.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        activeOptions={{ exact: item.to === "/" }}
                        onClick={() => setOpen(false)}
                        className="border-b border-navy-foreground/10 py-3.5 font-display text-xl text-navy-foreground/85 transition-colors hover:text-gold"
                        activeProps={{ className: "text-gold" }}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                  <div className="mt-auto space-y-3 pt-8">
                    <Button asChild variant="gold" size="xl" className="w-full">
                      <Link to="/admissions" onClick={() => setOpen(false)}>
                        Apply for Admission
                      </Link>
                    </Button>
                    <Button asChild variant="onDark" size="xl" className="w-full">
                      <a href={school.phoneHref}>
                        <Phone /> {school.phoneDisplay}
                      </a>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
