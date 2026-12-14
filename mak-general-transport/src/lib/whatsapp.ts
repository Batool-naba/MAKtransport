import { company } from "@/data/company";

/** Digits-only verified WhatsApp number, or "" when none is configured (button must then be hidden). */
export function whatsappNumber(): string {
  const n = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || company.whatsapp || "";
  const d = n.replace(/\D/g, "");
  return d.length >= 8 ? d : "";
}

/** wa.me link for one of the company phone numbers (all of them have WhatsApp). */
export function phoneWhatsAppHref(phone: string): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}`;
}

/** wa.me link with prefilled text. Only ever opened by an explicit user click after review. */
export function whatsappLink(number: string, lines: string[]): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(lines.filter(Boolean).join("\n"))}`;
}
