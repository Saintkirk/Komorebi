import { FlavorDetail } from "@/components/FlavorDetail";
import { useFlavorBySlug, useFlavors } from "@/hooks/use-flavors";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

function FlavorSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-10 md:px-8 md:pt-14">
      <div className="h-4 w-40 animate-pulse rounded-full bg-muted" />
      <div className="mt-8 grid items-center gap-10 md:mt-12 md:grid-cols-2 md:gap-16">
        <div className="aspect-square w-full animate-pulse rounded-2xl bg-muted" />
        <div className="flex flex-col gap-4">
          <div className="h-3 w-28 animate-pulse rounded-full bg-muted" />
          <div className="h-12 w-3/4 animate-pulse rounded-lg bg-muted" />
          <div className="h-4 w-24 animate-pulse rounded-full bg-muted" />
          <div className="mt-4 h-4 w-full animate-pulse rounded-full bg-muted" />
          <div className="h-4 w-5/6 animate-pulse rounded-full bg-muted" />
          <div className="mt-6 h-12 w-52 animate-pulse rounded-full bg-muted" />
        </div>
      </div>
    </div>
  );
}

function FlavorNotFound() {
  return (
    <section
      data-ocid="flavor.not_found_state"
      className="mx-auto flex max-w-2xl flex-col items-center px-5 py-28 text-center md:px-8"
    >
      <p className="label-eyebrow">Sabor no encontrado</p>
      <h1 className="mt-4 font-display text-3xl font-light tracking-tight text-foreground md:text-5xl">
        Este sabor ya no está en la colección
      </h1>
      <p className="mt-5 max-w-md font-body text-base leading-relaxed text-muted-foreground">
        Puede que haya cambiado de temporada. Descubre los sabores disponibles
        ahora mismo en nuestra colección.
      </p>
      <Link
        to="/"
        hash="colecciones"
        data-ocid="flavor.not_found_back_link"
        className="group mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-body text-xs font-medium uppercase tracking-[0.16em] text-primary-foreground transition-smooth hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <ArrowLeft
          className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
          strokeWidth={1.5}
        />
        Volver a la colección
      </Link>
    </section>
  );
}

export default function FlavorPage() {
  const { slug } = useParams({ from: "/sabores/$slug" });
  const { data: flavor, isLoading } = useFlavorBySlug(slug);
  const { data: flavors } = useFlavors();

  if (isLoading) return <FlavorSkeleton />;
  if (!flavor) return <FlavorNotFound />;

  const others = (flavors ?? [])
    .filter((item) => item.slug !== flavor.slug)
    .sort((a, b) => Number(a.displayOrder) - Number(b.displayOrder))
    .slice(0, 4);

  return <FlavorDetail flavor={flavor} others={others} />;
}
