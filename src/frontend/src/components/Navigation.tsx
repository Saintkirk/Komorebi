import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const NAV_LINKS = [
  { id: "colecciones", label: "Colecciones" },
  { id: "sobre-komorebi", label: "Sobre Komorebi" },
  { id: "filosofia", label: "Nuestra filosofía" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "faq", label: "FAQ" },
] as const;

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) {
      setActiveId("");
      return;
    }
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [isHome]);

  const scrollToSection = useCallback((id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 md:h-20 md:px-8">
        <Link
          to="/"
          data-ocid="nav.logo_link"
          className="flex flex-col leading-none transition-smooth hover:opacity-80"
          onClick={() => setOpen(false)}
        >
          <span className="font-display text-lg font-medium tracking-tight text-foreground md:text-xl">
            KOMOREBI
          </span>
          <span className="font-body text-[0.62rem] font-medium uppercase tracking-[0.34em] text-muted-foreground">
            Aireado
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              data-ocid={`nav.link.${link.id}`}
              onClick={() => scrollToSection(link.id)}
              className={cn(
                "relative font-body text-[0.7rem] font-medium uppercase tracking-[0.16em] transition-smooth",
                activeId === link.id
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {link.label}
              <span
                className={cn(
                  "absolute -bottom-1.5 left-0 h-px w-full origin-left bg-primary transition-transform duration-300",
                  activeId === link.id ? "scale-x-100" : "scale-x-0",
                )}
              />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            data-ocid="nav.reservar_button"
            onClick={() => scrollToSection("reservar")}
            className="hidden rounded-full bg-primary px-5 py-2.5 font-body text-[0.7rem] font-medium uppercase tracking-[0.16em] text-primary-foreground transition-smooth hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:inline-flex"
          >
            Reservar
          </button>
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            data-ocid="nav.menu_toggle"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-full text-foreground transition-smooth hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
          >
            {open ? (
              <X className="size-5" strokeWidth={1.5} />
            ) : (
              <Menu className="size-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-border/60 bg-background transition-[max-height,opacity] duration-300 lg:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav
          aria-label="Navegación móvil"
          className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              data-ocid={`nav.mobile_link.${link.id}`}
              onClick={() => scrollToSection(link.id)}
              className="rounded-lg px-3 py-3 text-left font-body text-sm text-foreground transition-smooth hover:bg-muted"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            data-ocid="nav.mobile_reservar_button"
            onClick={() => scrollToSection("reservar")}
            className="mt-2 rounded-full bg-primary px-5 py-3 font-body text-xs font-medium uppercase tracking-[0.16em] text-primary-foreground transition-smooth hover:bg-primary/90"
          >
            Reservar
          </button>
        </nav>
      </div>
    </header>
  );
}
