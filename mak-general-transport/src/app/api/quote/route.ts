import { randomUUID } from "node:crypto";
import { quoteSchema, fieldErrors } from "@/lib/validation";
import { guard, json } from "@/lib/security";
import { verifyTurnstile } from "@/lib/turnstile";
import { sendQuoteEmail } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const g = await guard(req, "quote");
  if (g instanceof Response) return g;

  const parsed = quoteSchema.safeParse(g.body);
  if (!parsed.success) return json({ ok: false, code: "validation", fields: fieldErrors(parsed.error) }, 400);
  const data = parsed.data;

  // Honeypot: pretend success so bots learn nothing.
  if (data.website) return json({ ok: true, ref: "MAK-" + randomUUID().slice(0, 8).toUpperCase() });

  const captcha = await verifyTurnstile(data.turnstileToken, g.ip);
  if (captcha === "invalid") return json({ ok: false, code: "captcha" }, 400);
  if (captcha === "unavailable") return json({ ok: false, code: "server" }, 503);

  const ref = "MAK-" + randomUUID().slice(0, 8).toUpperCase();
  const locale = (req.headers.get("x-locale") || "").slice(0, 5) || "n/a";
  const result = await sendQuoteEmail(data, ref, locale);
  if (result === "failed") return json({ ok: false, code: "server" }, 503);
  return json({ ok: true, ref, ...(result === "dev" ? { devMode: true } : {}) });
}
