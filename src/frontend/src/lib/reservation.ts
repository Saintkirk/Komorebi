export const WHATSAPP_NUMBER = "+56 9 5260 8723";

export interface ReservationSummaryInput {
  itemName: string;
  quantity: number;
  deliveryDate: string;
  customerName?: string;
  notes?: string;
}

export function formatReservationSummary(
  input: ReservationSummaryInput,
): string {
  const lines = [
    "Hola Komorebi Aireado, me gustaría reservar:",
    `• ${input.quantity} × ${input.itemName}`,
    `• Fecha de entrega: ${input.deliveryDate}`,
  ];
  if (input.customerName?.trim())
    lines.push(`• A nombre de: ${input.customerName.trim()}`);
  if (input.notes?.trim()) lines.push(`• Notas: ${input.notes.trim()}`);
  return lines.join("\n");
}

export function buildWhatsAppLink(
  summary: string,
  phone: string = WHATSAPP_NUMBER,
): string {
  const digits = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(summary)}`;
}
