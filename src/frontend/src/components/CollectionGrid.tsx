import { useFlavors } from "@/hooks/use-flavors";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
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

// The backend imageRef values point at paths that do not exist, so the
// slug-keyed generated asset is authoritative and the placeholder is the
// final fallback.
function resolveImage(slug: string): string {
  return FLAVOR_IMAGES[slug] ?? PLACEHOLDER_IMAGE;
}

function FlavorImage({ slug, name }: { slug: string; name: string }) {
  const [src, setSrc] = useState(() => resolveImage(slug));

  return (
    <img
      src={src}
      alt={`Tarta individual ${name}`}
      className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      loading="lazy"
      onError={() => {
        if (src !== PLACEHOLDER_IMAGE) setSrc(PLACEHOLDER_IMAGE);
      }}
    />
  );
}

function SkeletonCard({ id }: { id: string }) {
  return (
    <div
      key={id}
      className="animate-pulse rounded-2xl bg-card p-3 shadow-subtle"
    >
      <div className="aspect-square rounded-xl bg-muted" />
      <div className="mt-4 h-4 w-2/3 rounded bg-muted" />
      <div className="mt-2 h-3 w-1/2 rounded bg-muted" />
    </div>
  );
}

export function CollectionGrid() {
  const { data: flavors, isLoading } = useFlavors();
  const skeletons = Array.from({ length: 5 }, (_, i) => `flavor-skeleton-${i}`);

  return (
    <section
      id="colecciones"
      data-ocid="collections.section"
      className="scroll-mt-24 bg-background"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label-eyebrow">Colecciones</p>
            <h2 className="mt-3 font-display text-3xl font-light tracking-tight text-foreground md:text-5xl">
              Porciones individuales
            </h2>
          </div>
          <Link
            to="/"
            hash="colecciones"
            data-ocid="collections.ver_todas_link"
            className="group inline-flex items-center gap-2 font-body text-xs font-medium uppercase tracking-[0.16em] text-foreground transition-smooth hover:text-primary"
          >
            Ver todas
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-5">
          {isLoading
            ? skeletons.map((id) => <SkeletonCard key={id} id={id} />)
            : (flavors ?? []).map((flavor, index) => (
                <Link
                  key={flavor.id.toString()}
                  to="/sabores/$slug"
                  params={{ slug: flavor.slug }}
                  data-ocid={`collections.card.${index + 1}`}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-card p-3 shadow-subtle transition-smooth hover:-translate-y-1 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="relative overflow-hidden rounded-xl bg-muted">
                    <FlavorImage slug={flavor.slug} name={flavor.name} />
                    <span className="absolute right-2.5 top-2.5 rounded-full bg-accent/30 px-2.5 py-1 font-body text-[0.62rem] font-medium uppercase tracking-[0.12em] text-foreground backdrop-blur-sm">
                      {flavor.weightGrams.toString()} g
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
                    <h3 className="font-display text-lg font-normal leading-snug text-foreground">
                      {flavor.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 font-body text-xs leading-relaxed text-muted-foreground">
                      {flavor.ingredients}
                    </p>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
}
