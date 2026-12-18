import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

import { school } from "@/content/site";
import { cn } from "@/lib/utils";

import { WhatsAppIcon } from "./WhatsAppIcon";

/** WhatsApp chat button and back-to-top button fixed to the corner of every page. */
export function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        className={cn(
          "grid size-11 cursor-pointer place-items-center rounded-full bg-primary text-primary-foreground shadow-lift transition-all hover:bg-primary-glow",
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <ArrowUp className="size-5" />
      </button>
      <a
        href={school.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with the school on WhatsApp"
        className="grid size-14 place-items-center rounded-full bg-[oklch(0.72_0.19_150)] text-primary-foreground shadow-lift transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </div>
  );
}
