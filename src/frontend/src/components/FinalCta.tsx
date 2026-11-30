import { WHATSAPP_NUMBER } from "@/lib/reservation";
import { ArrowRight, MessageCircle } from "lucide-react";

const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^\d]/g, "")}`;

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function FinalCta() {
  return (
    <section
      id="contacto"
      data-ocid="finalcta.section"
      className="scroll-mt-24 bg-primary text-primary-foreground"
    >
      <div className="mx-auto max-w-4xl px-5 py-20 text-center md:px-8 md:py-28">
        <p className="font-body text-xs font-medium uppercase tracking-[0.22em] text-primary-foreground/70">
          Komorebi Aireado
        </p>
        <h2 className="mt-4 font-display text-4xl font-light leading-tight tracking-tight md:text-6xl">
          Reserva <em className="italic">ahora</em>
        </h2>
        <p className="mx-auto mt-5 max-w-lg font-body text-base leading-relaxed text-primary-foreground/80 md:text-lg">
          Elige tus sabores favoritos o un box de regalo y déjanos preparar algo
          especial para ti.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            data-ocid="finalcta.whatsapp_button"
            onClick={() => scrollTo("reservar")}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-background px-6 py-3.5 font-body text-xs font-medium uppercase tracking-[0.16em] text-primary transition-smooth hover:bg-background/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            <MessageCircle className="size-4" strokeWidth={1.5} />
            Reservar por WhatsApp
          </button>
          <button
            type="button"
            data-ocid="finalcta.tienda_button"
            onClick={() => scrollTo("colecciones")}
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3.5 font-body text-xs font-medium uppercase tracking-[0.16em] text-primary-foreground transition-smooth hover:border-primary-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
          >
            Ir a tienda online
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </button>
        </div>
        <p className="mt-8 font-body text-sm text-primary-foreground/75">
          Escríbenos directamente al{" "}
          <a
            href={WHATSAPP_CHAT_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="finalcta.whatsapp_link"
            className="inline-flex items-center gap-1.5 font-medium text-primary-foreground underline decoration-primary-foreground/40 underline-offset-4 transition-smooth hover:decoration-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            <MessageCircle
              className="size-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            {WHATSAPP_NUMBER}
          </a>
        </p>
      </div>
    </section>
  );
}
