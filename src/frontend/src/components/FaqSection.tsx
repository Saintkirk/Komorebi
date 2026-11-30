import { Minus, Plus } from "lucide-react";
import { useState } from "react";

const FAQS = [
  {
    q: "¿Con cuánta anticipación debo reservar?",
    a: "Todos los pedidos se preparan a mano, por lo que necesitamos al menos 24 horas de anticipación. Para boxes grandes o fechas especiales, te recomendamos reservar con 48 horas.",
  },
  {
    q: "¿Cómo debo conservar las porciones?",
    a: "Mantén las porciones refrigeradas hasta el momento de servir. No las congeles: el frío extremo altera la textura aireada fua-fua. Sácalas unos minutos antes para disfrutar todo su aroma.",
  },
  {
    q: "¿A qué zonas entregan?",
    a: "Entregamos en el sector oriente de Santiago —Providencia, Vitacura y Las Condes— con cadena de frío. También puedes recoger tu pedido con cita previa en nuestro taller.",
  },
  {
    q: "¿Puedo personalizar mi pedido?",
    a: "Sí. Puedes combinar sabores de verdura, elegir un box de regalo y añadir una nota personalizada. Cuéntanos tus preferencias al reservar por WhatsApp.",
  },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      data-ocid="faq.section"
      className="scroll-mt-24 bg-muted/40"
    >
      <div className="mx-auto max-w-3xl px-5 py-20 md:px-8 md:py-28">
        <div className="text-center">
          <p className="label-eyebrow">Preguntas frecuentes</p>
          <h2 className="mt-3 font-display text-3xl font-light tracking-tight text-foreground md:text-5xl">
            Todo lo que necesitas saber
          </h2>
        </div>

        <div className="mt-10 divide-y divide-border/70 border-y border-border/70">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.q} data-ocid={`faq.item.${index + 1}`}>
                <button
                  type="button"
                  data-ocid={`faq.toggle.${index + 1}`}
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-smooth hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="font-display text-lg font-normal text-foreground">
                    {faq.q}
                  </span>
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-foreground">
                    {isOpen ? (
                      <Minus className="size-4" strokeWidth={1.5} />
                    ) : (
                      <Plus className="size-4" strokeWidth={1.5} />
                    )}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-12 font-body text-sm leading-relaxed text-muted-foreground">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
