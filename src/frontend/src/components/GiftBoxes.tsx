import { useGiftBoxes } from "@/hooks/use-flavors";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

const GIFT_IMAGE = "/assets/generated/gift-boxes-botanico.dim_1400x900.jpg";
const PLACEHOLDER = "/assets/images/placeholder.svg";

/**
 * The backend catalog ships imageRef values under /assets/boxes/*.jpg that do
 * not exist in public/. Only trust a ref that points at a real asset folder;
 * everything else falls back to the generated gift-box photograph.
 */
function resolveBoxImage(imageRef: string): string {
  if (
    imageRef?.startsWith("/assets/generated/") ||
    imageRef?.startsWith("/assets/images/")
  ) {
    return imageRef;
  }
  return GIFT_IMAGE;
}

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function BoxCard({
  name,
  description,
  contents,
  imageRef,
  index,
}: {
  name: string;
  description: string;
  contents: string;
  imageRef: string;
  index: number;
}) {
  const [src, setSrc] = useState(() => resolveBoxImage(imageRef));

  return (
    <article
      data-ocid={`giftboxes.card.${index + 1}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-card shadow-subtle transition-smooth hover:-translate-y-1 hover:shadow-elevated"
    >
      <div className="relative overflow-hidden bg-muted">
        <img
          src={src}
          alt={`Box de regalo ${name}`}
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
          onError={() => setSrc(PLACEHOLDER)}
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-normal leading-snug text-foreground">
          {name}
        </h3>
        <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
        {contents ? (
          <p className="mt-3 font-body text-xs uppercase tracking-[0.12em] text-primary">
            {contents}
          </p>
        ) : null}
      </div>
    </article>
  );
}

function SkeletonCard() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl bg-card shadow-subtle">
      <div className="aspect-[4/3] bg-muted" />
      <div className="p-5">
        <div className="h-4 w-2/3 rounded bg-muted" />
        <div className="mt-3 h-3 w-full rounded bg-muted" />
        <div className="mt-2 h-3 w-1/2 rounded bg-muted" />
      </div>
    </div>
  );
}

export function GiftBoxes() {
  const { data: boxes, isPending } = useGiftBoxes();
  const skeletons = Array.from({ length: 3 }, (_, i) => `box-skeleton-${i}`);

  return (
    <section
      id="sobre-komorebi"
      data-ocid="giftboxes.section"
      className="scroll-mt-24 bg-muted/40"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="relative order-2 md:order-1">
            <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-accent/20 blur-2xl" />
            <div className="overflow-hidden rounded-[1.75rem] shadow-elevated">
              <img
                src={GIFT_IMAGE}
                alt="Caja de regalo abierta con porciones de pastelería de verduras y un lazo de lino"
                className="aspect-[14/9] w-full object-cover"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = PLACEHOLDER;
                }}
              />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <p className="label-eyebrow">Para regalar</p>
            <h2 className="mt-3 font-display text-3xl font-light tracking-tight text-foreground md:text-5xl">
              Boxes de <em className="italic text-primary">regalo</em>
            </h2>
            <p className="mt-5 max-w-md font-body text-base leading-relaxed text-muted-foreground md:text-lg">
              Elegantes, naturales y hechas para sorprender. Selecciones
              cuidadas de nuestras porciones individuales de verduras,
              presentadas en una caja lista para regalar.
            </p>
            <button
              type="button"
              data-ocid="giftboxes.ver_boxes_button"
              onClick={() => scrollTo("colecciones")}
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-body text-xs font-medium uppercase tracking-[0.16em] text-primary-foreground transition-smooth hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-muted"
            >
              Ver boxes
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </button>
          </div>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {isPending
            ? skeletons.map((id) => <SkeletonCard key={id} />)
            : (boxes ?? []).map((box, index) => (
                <BoxCard
                  key={box.id.toString()}
                  name={box.name}
                  description={box.description}
                  contents={box.contents}
                  imageRef={box.imageRef}
                  index={index}
                />
              ))}
        </div>

        <div
          id="filosofia"
          data-ocid="philosophy.section"
          className="mt-16 scroll-mt-24 border-t border-border/70 pt-12 md:mt-20 md:pt-16"
        >
          <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <div>
              <p className="label-eyebrow">Nuestra filosofía</p>
              <h2 className="mt-3 font-display text-3xl font-light tracking-tight text-foreground md:text-4xl">
                Menos, pero <em className="italic text-primary">mejor</em>
              </h2>
            </div>
            <p className="max-w-xl font-body text-base leading-relaxed text-muted-foreground md:text-lg">
              Creemos en la pastelería como un gesto sereno: porciones pequeñas,
              verduras de temporada y un dulzor contenido que deja hablar a cada
              verdura. Komorebi es la luz que se filtra entre las hojas; así
              queremos que se sienta cada bocado.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
