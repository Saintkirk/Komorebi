import { WHATSAPP_NUMBER } from "@/lib/reservation";
import { Link } from "@tanstack/react-router";
import { Instagram, Mail, MessageCircle } from "lucide-react";

const WHATSAPP_DIGITS = WHATSAPP_NUMBER.replace(/[^\d]/g, "");

const FOOTER_LINKS = [
  { id: "sobre-komorebi", label: "Sobre Komorebi" },
  { id: "filosofia", label: "Nuestra filosofía" },
  { id: "faq", label: "FAQ" },
  { id: "contacto", label: "Contáctanos" },
] as const;

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com", icon: Instagram },
  {
    label: "WhatsApp",
    href: `https://wa.me/${WHATSAPP_DIGITS}`,
    icon: MessageCircle,
  },
  { label: "Correo", href: "mailto:hola@komorebiaireado.com", icon: Mail },
] as const;

export function Footer() {
  const year = new Date().getFullYear();
  const caffeineHref = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  )}`;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="border-t border-border/70 bg-muted/50 texture-dappled">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-5">
            <Link
              to="/"
              className="flex flex-col leading-none"
              data-ocid="footer.logo_link"
            >
              <span className="font-display text-xl font-medium tracking-tight text-foreground">
                KOMOREBI
              </span>
              <span className="font-body text-[0.62rem] font-medium uppercase tracking-[0.34em] text-muted-foreground">
                Aireado
              </span>
            </Link>
            <p className="max-w-xs font-body text-sm leading-relaxed text-muted-foreground">
              Pastelería de verduras ligera y artesanal. Elaboraciones
              conscientes inspiradas en la huerta, con beterraga, zapallo,
              zanahoria y otras verduras de temporada.
            </p>
            <div className="flex items-center gap-3">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  data-ocid={`footer.social.${label.toLowerCase()}`}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-smooth hover:border-primary hover:text-primary"
                >
                  <Icon className="size-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="label-eyebrow mb-4">Explorar</h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    data-ocid={`footer.link.${link.id}`}
                    onClick={() => scrollTo(link.id)}
                    className="font-body text-sm text-muted-foreground transition-smooth hover:text-foreground"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label-eyebrow mb-4">Visítanos</h3>
            <ul className="space-y-3 font-body text-sm text-muted-foreground">
              <li>Recogida y entrega con cita previa</li>
              <li>Lun – Sáb · 10:00 – 19:00</li>
              <li>
                <a
                  href="mailto:hola@komorebiaireado.com"
                  className="transition-smooth hover:text-foreground"
                >
                  hola@komorebiaireado.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border/70 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="font-body text-xs text-muted-foreground">
            © {year} Komorebi Aireado. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-body text-xs text-muted-foreground">
            <a
              href="#aviso-legal"
              className="transition-smooth hover:text-foreground"
            >
              Aviso legal
            </a>
            <a
              href="#privacidad"
              className="transition-smooth hover:text-foreground"
            >
              Privacidad
            </a>
            <a
              href="#cookies"
              className="transition-smooth hover:text-foreground"
            >
              Cookies
            </a>
            <a
              href={caffeineHref}
              target="_blank"
              rel="noreferrer"
              className="transition-smooth hover:text-foreground"
            >
              © {year}. Built with love using caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
