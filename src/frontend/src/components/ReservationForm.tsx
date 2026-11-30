import { ReservationError } from "@/backend";
import { useFlavors, useGiftBoxes } from "@/hooks/use-flavors";
import { useCreateReservation } from "@/hooks/use-reservations";
import { buildWhatsAppLink, formatReservationSummary } from "@/lib/reservation";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { useMemo, useState } from "react";

const MIN_LEAD_MS = 24 * 60 * 60 * 1000;
// Santiago de Chile local offset (UTC-3), matching the backend's lead-time check.
const SANTIAGO_OFFSET_MS = -3 * 60 * 60 * 1000;

/**
 * The minimum delivery day as a `YYYY-MM-DD` string, computed in the same
 * Santiago (UTC-3) local frame the backend compares against. Using the
 * browser's own timezone here would shift the day for visitors outside UTC-3
 * and reject dates the server accepts.
 */
function minDeliveryDate(): string {
  const local = new Date(Date.now() + MIN_LEAD_MS + SANTIAGO_OFFSET_MS);
  const y = local.getUTCFullYear();
  const m = String(local.getUTCMonth() + 1).padStart(2, "0");
  const d = String(local.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const DATE_VALUE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Keep the native date input's value in a strict `YYYY-MM-DD` shape.
 * Automated browsers can type into the date segments and produce malformed
 * strings (e.g. "12026-01-01"); anything that is not a real calendar date is
 * discarded so the field never holds an invalid value.
 */
function normalizeDateInputValue(raw: string): string {
  if (!DATE_VALUE_PATTERN.test(raw)) return "";
  const [y, m, d] = raw.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  if (
    date.getFullYear() !== y ||
    date.getMonth() !== m - 1 ||
    date.getDate() !== d
  ) {
    return "";
  }
  return raw;
}

/**
 * Days since the Unix epoch for a `YYYY-MM-DD` string, computed in UTC so the
 * comparison is a pure calendar-day comparison with no timezone drift. This
 * mirrors the backend's `parseDateDays`, so a date the input accepts is never
 * rejected by the form's own validation.
 */
function dateToDayIndex(value: string): number | null {
  if (!DATE_VALUE_PATTERN.test(value)) return null;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (
    date.getUTCFullYear() !== y ||
    date.getUTCMonth() !== m - 1 ||
    date.getUTCDate() !== d
  ) {
    return null;
  }
  return Math.floor(date.getTime() / 86_400_000);
}

function formatDisplayDate(value: string): string {
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return value;
  return new Date(y, m - 1, d).toLocaleDateString("es-CO", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

const ERROR_MESSAGES: Record<ReservationError, string> = {
  [ReservationError.emptyName]: "Escribe tu nombre para continuar.",
  [ReservationError.emptyPhone]: "Indica un teléfono o WhatsApp de contacto.",
  [ReservationError.invalidQuantity]: "La cantidad debe ser al menos 1.",
  [ReservationError.invalidDeliveryDate]: "Elige una fecha de entrega válida.",
  [ReservationError.deliveryTooSoon]:
    "Necesitamos al menos 24 h de anticipación.",
  [ReservationError.unknownItem]: "Selecciona un sabor o box disponible.",
};

interface Confirmation {
  summary: string;
  whatsapp: string;
}

export function ReservationForm() {
  const { data: flavors } = useFlavors();
  const { data: boxes } = useGiftBoxes();
  const mutation = useCreateReservation();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [itemKey, setItemKey] = useState("");
  const [quantity, setQuantity] = useState("1");
  // Holds the raw value the date control reports. It is normalized to a strict
  // `YYYY-MM-DD` string only at submit time, so typing into the native date
  // segments never gets wiped mid-entry by a controlled re-render.
  const [deliveryDate, setDeliveryDate] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  // Recomputed on every render so the input's advertised `min` and the
  // submit-time validation always agree, even if the page stays open past
  // midnight (a mount-frozen value would drift and reject valid dates).
  const minDate = minDeliveryDate();

  const options = useMemo(() => {
    const flavorOptions = (flavors ?? []).map((f) => ({
      key: `flavor:${f.id.toString()}`,
      label: f.name,
    }));
    const boxOptions = (boxes ?? []).map((b) => ({
      key: `box:${b.id.toString()}`,
      label: `Box · ${b.name}`,
    }));
    return [...flavorOptions, ...boxOptions];
  }, [flavors, boxes]);

  const selectedLabel =
    options.find((o) => o.key === itemKey)?.label ?? "tu pedido";

  function validate(dateValue: string): boolean {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Escribe tu nombre.";
    if (!phone.trim()) next.phone = "Indica tu teléfono o WhatsApp.";
    if (!itemKey) next.item = "Elige un sabor o un box.";
    const qty = Number(quantity);
    if (!Number.isInteger(qty) || qty < 1)
      next.quantity = "La cantidad debe ser al menos 1.";
    const normalizedDate = normalizeDateInputValue(dateValue);
    const dayIndex = dateToDayIndex(normalizedDate);
    const minDayIndex = dateToDayIndex(minDate);
    if (!normalizedDate || dayIndex === null) {
      next.deliveryDate = "Elige una fecha de entrega.";
    } else if (minDayIndex !== null && dayIndex < minDayIndex) {
      next.deliveryDate = "La entrega requiere al menos 24 h de anticipación.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Read the date from the control itself: the value the input actually
    // holds (and advertises via `min`) is the one we validate and submit, so
    // a date the input accepts is never rejected by our own validation.
    const dateField = e.currentTarget.elements.namedItem("deliveryDate");
    const rawDate =
      dateField instanceof HTMLInputElement ? dateField.value : deliveryDate;
    const normalizedDate = normalizeDateInputValue(rawDate);
    setDeliveryDate(normalizedDate);
    if (!validate(normalizedDate)) return;

    const [kind, rawId] = itemKey.split(":");
    const id = BigInt(rawId);
    const item =
      kind === "box"
        ? ({ __kind__: "box", box: id } as const)
        : ({ __kind__: "flavor", flavor: id } as const);

    mutation.mutate(
      {
        customerName: name.trim(),
        phone: phone.trim(),
        item,
        quantity: BigInt(Number(quantity)),
        deliveryDate: normalizedDate,
        notes: notes.trim() ? notes.trim() : undefined,
      },
      {
        onSuccess: (result) => {
          if (result.__kind__ === "ok") {
            const summary = formatReservationSummary({
              itemName: selectedLabel,
              quantity: Number(quantity),
              deliveryDate: formatDisplayDate(normalizedDate),
              customerName: name.trim(),
              notes: notes.trim() || undefined,
            });
            setConfirmation({
              summary,
              whatsapp: buildWhatsAppLink(summary),
            });
          } else {
            setErrors({ form: ERROR_MESSAGES[result.err] });
          }
        },
        onError: () => {
          setErrors({
            form: "No pudimos guardar tu reserva. Inténtalo de nuevo.",
          });
        },
      },
    );
  }

  function resetForm() {
    setConfirmation(null);
    setName("");
    setPhone("");
    setItemKey("");
    setQuantity("1");
    setDeliveryDate("");
    setNotes("");
    setErrors({});
  }

  const inputClass =
    "w-full rounded-xl border border-input bg-card px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/70 transition-smooth focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40";

  if (confirmation) {
    return (
      <section
        id="reservar"
        data-ocid="reservation.section"
        className="scroll-mt-24 bg-background"
      >
        <div className="mx-auto max-w-2xl px-5 py-20 md:px-8 md:py-28">
          <div
            data-ocid="reservation.success_state"
            className="rounded-3xl border border-border/70 bg-card p-8 text-center shadow-subtle md:p-12"
          >
            <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-success/15 text-success">
              <CheckCircle2 className="size-7" strokeWidth={1.5} />
            </span>
            <h2 className="mt-6 font-display text-3xl font-light tracking-tight text-foreground">
              ¡Reserva recibida!
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted-foreground">
              Guardamos tu pedido. Para confirmarlo y coordinar la entrega,
              continúa la conversación por WhatsApp.
            </p>
            <pre className="mt-6 whitespace-pre-wrap rounded-2xl bg-muted/60 p-5 text-left font-body text-sm leading-relaxed text-foreground">
              {confirmation.summary}
            </pre>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={confirmation.whatsapp}
                target="_blank"
                rel="noreferrer"
                data-ocid="reservation.whatsapp_link"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-body text-xs font-medium uppercase tracking-[0.16em] text-primary-foreground transition-smooth hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                <MessageCircle className="size-4" strokeWidth={1.5} />
                Continuar por WhatsApp
              </a>
              <button
                type="button"
                data-ocid="reservation.new_button"
                onClick={resetForm}
                className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3.5 font-body text-xs font-medium uppercase tracking-[0.16em] text-foreground transition-smooth hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Hacer otra reserva
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="reservar"
      data-ocid="reservation.section"
      className="scroll-mt-24 bg-background"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <div>
            <p className="label-eyebrow">Reserva</p>
            <h2 className="mt-3 font-display text-3xl font-light tracking-tight text-foreground md:text-5xl">
              Reserva tu <em className="italic text-primary">porción</em>
            </h2>
            <p className="mt-5 max-w-sm font-body text-base leading-relaxed text-muted-foreground">
              Cuéntanos qué te apetece y cuándo lo necesitas. Preparamos cada
              pedido a mano con al menos 24 h de anticipación.
            </p>
            <ul className="mt-8 space-y-3 font-body text-sm text-muted-foreground">
              <li>· Porciones individuales de 90 g</li>
              <li>
                · Entrega en cadena de frío en Providencia, Vitacura y Las
                Condes
              </li>
              <li>· Confirmación directa por WhatsApp</li>
            </ul>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            data-ocid="reservation.form"
            className="rounded-3xl border border-border/70 bg-card p-6 shadow-subtle md:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label
                  htmlFor="res-name"
                  className="mb-1.5 block font-body text-xs font-medium uppercase tracking-[0.12em] text-foreground"
                >
                  Nombre
                </label>
                <input
                  id="res-name"
                  data-ocid="reservation.name_input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre"
                  className={inputClass}
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <p
                    data-ocid="reservation.name_error"
                    className="mt-1.5 font-body text-xs text-destructive"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="sm:col-span-1">
                <label
                  htmlFor="res-phone"
                  className="mb-1.5 block font-body text-xs font-medium uppercase tracking-[0.12em] text-foreground"
                >
                  Teléfono / WhatsApp
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  data-ocid="reservation.phone_input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+57 300 000 0000"
                  className={inputClass}
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && (
                  <p
                    data-ocid="reservation.phone_error"
                    className="mt-1.5 font-body text-xs text-destructive"
                  >
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="res-item"
                  className="mb-1.5 block font-body text-xs font-medium uppercase tracking-[0.12em] text-foreground"
                >
                  Sabor o box
                </label>
                <select
                  id="res-item"
                  data-ocid="reservation.item_select"
                  value={itemKey}
                  onChange={(e) => setItemKey(e.target.value)}
                  className={inputClass}
                  aria-invalid={!!errors.item}
                >
                  <option value="">Selecciona una opción</option>
                  {options.map((o) => (
                    <option key={o.key} value={o.key}>
                      {o.label}
                    </option>
                  ))}
                </select>
                {errors.item && (
                  <p
                    data-ocid="reservation.item_error"
                    className="mt-1.5 font-body text-xs text-destructive"
                  >
                    {errors.item}
                  </p>
                )}
              </div>

              <div className="sm:col-span-1">
                <label
                  htmlFor="res-qty"
                  className="mb-1.5 block font-body text-xs font-medium uppercase tracking-[0.12em] text-foreground"
                >
                  Cantidad
                </label>
                <input
                  id="res-qty"
                  type="number"
                  min={1}
                  data-ocid="reservation.quantity_input"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className={inputClass}
                  aria-invalid={!!errors.quantity}
                />
                {errors.quantity && (
                  <p
                    data-ocid="reservation.quantity_error"
                    className="mt-1.5 font-body text-xs text-destructive"
                  >
                    {errors.quantity}
                  </p>
                )}
              </div>

              <div className="sm:col-span-1">
                <label
                  htmlFor="res-date"
                  className="mb-1.5 block font-body text-xs font-medium uppercase tracking-[0.12em] text-foreground"
                >
                  Fecha de entrega
                </label>
                <input
                  id="res-date"
                  name="deliveryDate"
                  type="date"
                  min={minDate}
                  data-ocid="reservation.date_input"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className={inputClass}
                  aria-invalid={!!errors.deliveryDate}
                />
                {errors.deliveryDate && (
                  <p
                    data-ocid="reservation.date_error"
                    className="mt-1.5 font-body text-xs text-destructive"
                  >
                    {errors.deliveryDate}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="res-notes"
                  className="mb-1.5 block font-body text-xs font-medium uppercase tracking-[0.12em] text-foreground"
                >
                  Notas{" "}
                  <span className="text-muted-foreground">(opcional)</span>
                </label>
                <textarea
                  id="res-notes"
                  rows={3}
                  data-ocid="reservation.notes_input"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Alergias, dedicatoria o preferencias"
                  className={`${inputClass} resize-none`}
                />
              </div>
            </div>

            {errors.form && (
              <p
                data-ocid="reservation.form_error"
                className="mt-5 rounded-xl bg-destructive/10 px-4 py-3 font-body text-sm text-destructive"
              >
                {errors.form}
              </p>
            )}

            <button
              type="submit"
              data-ocid="reservation.submit_button"
              disabled={mutation.isPending}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-body text-xs font-medium uppercase tracking-[0.16em] text-primary-foreground transition-smooth hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card disabled:cursor-not-allowed disabled:opacity-60"
            >
              {mutation.isPending ? "Guardando reserva…" : "Reservar ahora"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
