import {
  Clock,
  MapPin,
  MessageCircle,
  Package,
  Snowflake,
  Sparkles,
} from "lucide-react";

const STEPS = [
  {
    icon: MessageCircle,
    title: "Haces tu pedido",
    text: "Elige tus sabores o un box y resérvalo por WhatsApp con al menos 24 h de anticipación.",
  },
  {
    icon: Sparkles,
    title: "Preparamos tu pedido",
    text: "Elaboramos cada porción a mano el mismo día, con verduras frescas de temporada.",
  },
  {
    icon: Package,
    title: "Entrega en cadena de frío",
    text: "Empacamos en frío para que llegue intacta, con toda su textura aireada.",
  },
  {
    icon: Snowflake,
    title: "Disfruta",
    text: "Mantén refrigerado hasta el momento de servir y disfruta cada bocado.",
  },
] as const;

const INFO = [
  {
    icon: Clock,
    label: "Anticipación",
    value: "24 h",
    detail: "Pedidos con un día de antelación",
  },
  {
    icon: Snowflake,
    label: "Conservación",
    value: "Refrigerado",
    detail: "No congelar",
  },
  {
    icon: MapPin,
    label: "Cobertura",
    value: "Sector oriente de Santiago",
    detail: "Providencia, Vitacura y Las Condes",
  },
] as const;

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      data-ocid="howitworks.section"
      className="scroll-mt-24 bg-background"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="max-w-2xl">
          <p className="label-eyebrow">Cómo funciona</p>
          <h2 className="mt-3 font-display text-3xl font-light tracking-tight text-foreground md:text-5xl">
            De nuestra cocina a tu mesa
          </h2>
        </div>

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <li
              key={title}
              data-ocid={`howitworks.step.${index + 1}`}
              className="relative flex flex-col"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-primary shadow-subtle">
                  <Icon className="size-5" strokeWidth={1.25} />
                </span>
                <span className="font-display text-2xl font-light text-accent-foreground/40">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-normal text-foreground">
                {title}
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
                {text}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border/70 bg-border/70 sm:grid-cols-3">
          {INFO.map(({ icon: Icon, label, value, detail }) => (
            <div
              key={label}
              data-ocid={`howitworks.info.${label.toLowerCase()}`}
              className="flex items-start gap-4 bg-card px-6 py-6"
            >
              <Icon
                className="mt-0.5 size-5 shrink-0 text-primary"
                strokeWidth={1.25}
              />
              <div>
                <p className="label-eyebrow">{label}</p>
                <p className="mt-1 font-display text-lg text-foreground">
                  {value}
                </p>
                <p className="font-body text-xs text-muted-foreground">
                  {detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
