import { Leaf, Snowflake, Sprout, Wind } from "lucide-react";

const VALUES = [
  {
    icon: Leaf,
    title: "Verduras de temporada",
    caption: "Selección natural",
  },
  {
    icon: Wind,
    title: "Ligera y aireada",
    caption: "Textura sutil",
  },
  {
    icon: Sprout,
    title: "Menos azúcar",
    caption: "Dulzor equilibrado",
  },
  {
    icon: Snowflake,
    title: "Cadena de frío",
    caption: "Frescura garantizada",
  },
] as const;

export function ValueProps() {
  return (
    <section
      data-ocid="values.section"
      className="border-y border-border/70 bg-muted/40"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-10 px-5 py-12 md:grid-cols-4 md:divide-x md:divide-border/70 md:px-8 md:py-14">
        {VALUES.map(({ icon: Icon, title, caption }) => (
          <div
            key={title}
            data-ocid={`values.item.${title.toLowerCase().replace(/\s+/g, "-")}`}
            className="flex flex-col items-center px-4 text-center"
          >
            <Icon className="size-7 text-primary" strokeWidth={1.25} />
            <p className="mt-4 font-body text-[0.7rem] font-medium uppercase tracking-[0.16em] text-foreground">
              {title}
            </p>
            <p className="mt-1.5 font-body text-xs text-muted-foreground">
              {caption}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
