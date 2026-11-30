import { ArrowRight, MessageCircle } from "lucide-react";

const HERO_IMAGE = "/assets/generated/hero-matcha.dim_1200x1400.jpg";

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Hero() {
  return (
    <section
      id="inicio"
      data-ocid="hero.section"
      className="relative overflow-hidden bg-background texture-dappled"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 md:grid-cols-2 md:gap-16 md:px-8 md:pb-24 md:pt-16">
        <div className="max-w-xl animate-fade-up">
          <p className="label-eyebrow">Pastelería botánica</p>
          <h1 className="mt-5 font-display text-5xl font-light leading-[0.95] tracking-tight text-foreground md:text-7xl">
            Pastelería de verduras,{" "}
            <em className="italic text-primary">ligera</em> y artesanal.
          </h1>
          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-muted-foreground md:text-lg">
            Porciones individuales de 90 g con una textura aireada{" "}
            <em className="italic">fua-fua</em>. Elaboraciones conscientes que
            celebran la huerta: beterraga, zapallo, zanahoria y otras verduras
            de temporada.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              data-ocid="hero.reservar_button"
              onClick={() => scrollTo("reservar")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-body text-xs font-medium uppercase tracking-[0.16em] text-primary-foreground transition-smooth hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <MessageCircle className="size-4" strokeWidth={1.5} />
              Reservar por WhatsApp
            </button>
            <button
              type="button"
              data-ocid="hero.tienda_button"
              onClick={() => scrollTo("colecciones")}
              className="group inline-flex items-center justify-center gap-2 rounded-full px-2 py-3.5 font-body text-xs font-medium uppercase tracking-[0.16em] text-foreground transition-smooth hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Ir a tienda online
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </button>
          </div>
        </div>

        <div className="relative animate-fade-in">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-accent/20 blur-2xl" />
          <div className="overflow-hidden rounded-[1.75rem] shadow-elevated">
            <img
              src={HERO_IMAGE}
              alt="Porción individual de pastelería de verduras en capas sobre un plato de cerámica crema, con sombras de hojas"
              className="aspect-[4/5] w-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
