import { z } from "zod";

/**
 * Shared client/server schemas. Error messages are i18n KEYS (under `<ns>.errors.*`),
 * never display text, so the UI translates them.
 */

// Confirmed on the client letterhead: light-truck, heavy-truck.
// All others are CANDIDATES pending client approval (blueprint section 6).
export const SERVICE_META = [
  { id: "light-truck", confirmed: true },
  { id: "heavy-truck", confirmed: true },
  { id: "flatbed", confirmed: true },
  { id: "low-bed", confirmed: false },
  { id: "container", confirmed: true },
  { id: "reefer", confirmed: true },
  { id: "construction", confirmed: true },
  { id: "rental", confirmed: true },
  { id: "corporate", confirmed: false },
] as const;
export type ServiceId = (typeof SERVICE_META)[number]["id"];
export const isServiceId = (v: unknown): v is ServiceId =>
  typeof v === "string" && SERVICE_META.some((s) => s.id === v);

export const LIMITS = { short: 120, cargo: 500, notes: 1000, message: 2000, name: 100 } as const;

/** Normalise to E.164-ish. Default country +971; other international numbers allowed. */
export function normalizePhone(raw: string): string {
  let s = raw.trim().replace(/[\s\-().]/g, "");
  if (s.startsWith("00")) s = "+" + s.slice(2);
  if (s.startsWith("+")) return "+" + s.slice(1).replace(/\D/g, "");
  const d = s.replace(/\D/g, "");
  if (d.startsWith("971")) return "+" + d;
  if (d.startsWith("0")) return "+971" + d.slice(1);
  return "+971" + d;
}
const PHONE_RE = /^\+[1-9]\d{7,14}$/;

/** Today's calendar date (YYYY-MM-DD) in UAE local time. */
export function uaeToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dubai", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

const text = (max: number, min = 2) =>
  z.string().trim().min(1, "required").min(min, "tooShort").max(max, "tooLong");
const optText = (max: number) =>
  z.string().trim().max(max, "tooLong").optional().transform((v) => v || undefined);

const phone = z
  .string()
  .trim()
  .min(1, "required")
  .max(30, "tooLong")
  .transform(normalizePhone)
  .refine((v) => PHONE_RE.test(v), "invalidPhone");
const optEmail = z
  .string()
  .trim()
  .max(254, "tooLong")
  .optional()
  .transform((v) => v || undefined)
  .refine((v) => v === undefined || z.email().safeParse(v).success, "invalidEmail");

const optWeight = z
  .union([z.string(), z.number()])
  .optional()
  .transform((v) => (v === undefined || v === "" ? undefined : String(v).trim().replace(",", ".")))
  .refine((v) => v === undefined || (/^\d+(\.\d+)?$/.test(v) && Number(v) > 0 && Number(v) <= 1_000_000), "invalidNumber")
  .transform((v) => (v === undefined ? undefined : Number(v)));

const optDate = z
  .string()
  .trim()
  .optional()
  .transform((v) => v || undefined)
  .refine((v) => v === undefined || (/^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v))), "invalidDate")
  .refine((v) => v === undefined || v >= uaeToday(), "pastDate");

const common = {
  turnstileToken: z.string().max(4096).optional(),
  website: z.string().max(200).optional(), // honeypot: must stay empty
};

export const quoteSchema = z.object({
  service: z.string().refine(isServiceId, "invalidService"),
  pickup: text(LIMITS.short),
  destination: text(LIMITS.short),
  cargo: text(LIMITS.cargo, 3),
  weight: optWeight,
  weightUnit: z.enum(["kg", "ton"]).optional().default("kg"),
  dimensions: optText(LIMITS.short),
  date: optDate,
  name: text(LIMITS.name),
  company: optText(LIMITS.name),
  phone,
  email: optEmail,
  notes: optText(LIMITS.notes),
  privacy: z.literal(true, "privacy"),
  ...common,
});
export type QuoteInput = z.input<typeof quoteSchema>;
export type QuoteData = z.output<typeof quoteSchema>;

export const contactSchema = z
  .object({
    name: text(LIMITS.name),
    contact: z.string().trim().min(1, "required").max(254, "tooLong"),
    subject: text(LIMITS.short, 2),
    message: text(LIMITS.message, 5),
    privacy: z.literal(true, "privacy"),
    ...common,
  })
  .transform((d, ctx) => {
    if (d.contact.includes("@")) {
      if (!z.email().safeParse(d.contact).success) {
        ctx.issues.push({ code: "custom", message: "invalidEmail", path: ["contact"], input: d.contact });
        return z.NEVER;
      }
      return { ...d, contactType: "email" as const };
    }
    const p = normalizePhone(d.contact);
    if (!PHONE_RE.test(p)) {
      ctx.issues.push({ code: "custom", message: "invalidContact", path: ["contact"], input: d.contact });
      return z.NEVER;
    }
    return { ...d, contactType: "phone" as const, contact: p };
  });
export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

/** Map zod issues to {field: errorKey} (first issue per field). */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const i of error.issues) {
    const k = String(i.path[0] ?? "form");
    if (!out[k]) out[k] = /^[A-Za-z]+$/.test(i.message) ? i.message : "required";
  }
  return out;
}

export type ApiResult =
  | { ok: true; ref: string; devMode?: boolean }
  | { ok: false; code: "validation" | "captcha" | "rate" | "server" | "origin"; fields?: Record<string, string> };
