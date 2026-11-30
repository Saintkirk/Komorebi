import type { Flavor } from "@/backend";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Leaf, Scale } from "lucide-react";
import { useState } from "react";

const PLACEHOLDER_IMAGE = "/assets/images/placeholder.svg";

const FLAVOR_IMAGES: Record<string, string> = {
  "matcha-y-yuzu": "/assets/generated/flavor-beterraga-cacao.dim_900x900.jpg",
  "frutos-rojos-y-rosas":
    "/assets/generated/flavor-zapallo-canela.dim_900x900.jpg",
  "citricos-y-amapola":
    "/assets/generated/flavor-zanahoria-naranja.dim_900x900.jpg",
  "chocolate-y-avellana":
    "/assets/generated/flavor-espinaca-limon.dim_900x900.jpg",
  "pistacho-y-frambuesa":
    "/assets/generated/flavor-remolacha-frambuesa.dim_900x900.jpg",
};

function imageFor(slug: string): string {
  return FLAVOR_IMAGES[slug] ?? PLACEHOLDER_IMAGE;
}

function FlavorImage({
  slug,
  name,
  className,
  loading,
}: {
  slug: string;
  name: string;
  className: string;
  loading: "eager" | "lazy";
}) {
  const [src, setSrc] = useState(() => imageFor(slug));

  return (
    <img
      src={src}
      alt={`Tarta ${name} de Komorebi Aireado`}
      className={className}
      loading={loading}
      onError={() => {
        if (src !== PLACEHOLDER_IMAGE) setSrc(PLACEHOLDER_IMAGE);
      }}
    />
  );
}

interface FlavorDetailProps {
  flavor: Flavor;
  others: Flavor[];
}

export function FlavorDetail({ flavor, others }: FlavorDetailProps) {
  const weight = Number(flavor.weightGrams);

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-10 md:px-8 md:pt-14">
      <Link
        to="/"
        hash="colecciones"
        data-ocid="flavor.back_link"
        className="group inline-flex items-center gap-2 font-body text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground transition-smooth hover:text-foreground"
      >
        <ArrowLeft
          className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
          strokeWidth={1.5}
        />
        Volver a la colección
      </Link>

      <div className="mt-8 grid items-center gap-10 md:mt-12 md:grid-cols-2 md:gap-16">
        <div className="relative">
          <div className="texture-dappled absolute -inset-4 -z-10 rounded-[2rem]" />
          <div className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-[0_24px_60px_-30px_oklch(var(--shadow-soft-color)/0.35)]">
            <FlavorImage
              slug={flavor.slug}
              name={flavor.name}
              className="aspect-square w-full object-cover"
              loading="eager"
            />
          </div>
        </div>

        <div className="flex flex-col">
          <p className="label-eyebrow">Sabor de temporada</p>
          <h1 className="mt-4 font-display text-4xl font-light leading-[1.05] tracking-tight text-foreground md:text-6xl">
            {flavor.name}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-secondary/60 px-3.5 py-1.5 font-body text-xs font-medium text-secondary-foreground">
              <Scale className="size-3.5" strokeWidth={1.5} />
              {weight} g
            </span>
            <span className="inline-flex items-center gap-2 font-body text-xs text-muted-foreground">
              <Leaf className="size-3.5" strokeWidth={1.5} />
              Elaboración artesanal
            </span>
          </div>

          <p className="mt-7 max-w-prose font-body text-base leading-relaxed text-foreground/85 md:text-lg">
            {flavor.description}
          </p>

          <div className="mt-8 border-t border-border/70 pt-6">
            <p className="label-eyebrow">Ingredientes</p>
            <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
              {flavor.ingredients}
            </p>
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/"
              hash={`reservar?sabor=${flavor.slug}`}
              data-ocid="flavor.reserve_button"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-body text-xs font-medium uppercase tracking-[0.16em] text-primary-foreground transition-smooth hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Reservar este sabor
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
            <Link
              to="/"
              hash="colecciones"
              data-ocid="flavor.collection_link"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-7 py-3.5 font-body text-xs font-medium uppercase tracking-[0.16em] text-foreground transition-smooth hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Ver toda la colección
            </Link>
          </div>
        </div>
      </div>

      {others.length > 0 && (
        <section className="mt-20 md:mt-28" aria-labelledby="otros-sabores">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="label-eyebrow">Sigue explorando</p>
              <h2
                id="otros-sabores"
                className="mt-3 font-display text-2xl font-light tracking-tight text-foreground md:text-3xl"
              >
                Otros sabores
              </h2>
            </div>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {others.map((other, index) => (
              <li key={other.id.toString()}>
                <Link
                  to="/sabores/$slug"
                  params={{ slug: other.slug }}
                  data-ocid={`flavor.other_link.${index + 1}`}
                  className="group block overflow-hidden rounded-xl border border-border/70 bg-card transition-smooth hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_oklch(var(--shadow-soft-color)/0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <div className="overflow-hidden">
                    <FlavorImage
                      slug={other.slug}
                      name={other.name}
                      className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-display text-base font-normal leading-tight text-foreground">
                      {other.name}
                    </p>
                    <p className="mt-1 font-body text-xs text-muted-foreground">
                      {Number(other.weightGrams)} g
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
