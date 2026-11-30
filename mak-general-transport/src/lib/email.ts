import { Resend } from "resend";
import { escapeHtml as h, oneLine } from "./security";
import type { QuoteData, ContactData } from "./validation";

let client: Resend | null = null;
const getClient = () => (client ??= new Resend(process.env.RESEND_API_KEY));

export type SendResult = "sent" | "dev" | "failed";

interface Mail { subject: string; html: string; text: string; replyTo?: string; ref: string }

/** Recipient/from come ONLY from env, never from user input. */
async function send(kind: "quote" | "contact", mail: Mail): Promise<SendResult> {
  const to = (kind === "quote" ? process.env.QUOTE_RECIPIENT_EMAIL : process.env.CONTACT_RECIPIENT_EMAIL) || process.env.QUOTE_RECIPIENT_EMAIL;
  const from = process.env.EMAIL_FROM;
  if (!process.env.RESEND_API_KEY || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`[email] dev mode: email env not fully set; NOT sending ${kind} ${mail.ref}.`);
      return "dev";
    }
    console.error("[email] missing RESEND_API_KEY / recipient / EMAIL_FROM in production");
    return "failed";
  }
  try {
    const res = await Promise.race([
      getClient().emails.send(
        { from, to: [to], subject: mail.subject, html: mail.html, text: mail.text, ...(mail.replyTo ? { replyTo: mail.replyTo } : {}) },
        { idempotencyKey: `${kind}-${mail.ref}` },
      ),
      new Promise<never>((_, rej) => setTimeout(() => rej(new Error("timeout")), 10_000)),
    ]);
    if (res.error) { console.error(`[email] provider rejected ${kind} ${mail.ref}: ${res.error.name}`); return "failed"; }
    return "sent";
  } catch (e) {
    console.error(`[email] send failed ${kind} ${mail.ref}: ${e instanceof Error ? e.message : "error"}`);
    return "failed";
  }
}

const row = (k: string, v: unknown) =>
  v === undefined || v === "" ? "" : `<tr><td style="padding:6px 12px;color:#52645b;vertical-align:top;white-space:nowrap">${h(k)}</td><td style="padding:6px 12px;color:#101820;white-space:pre-wrap">${h(v)}</td></tr>`;
const wrap = (title: string, rows: string, ref: string) =>
  `<div style="font-family:Arial,sans-serif"><h2 style="color:#087c41">${h(title)}</h2><table style="border-collapse:collapse">${rows}</table><p style="color:#52645b;font-size:12px">Ref ${h(ref)}. Submitted via website form; customer has not been contacted yet.</p></div>`;

export function sendQuoteEmail(d: QuoteData, ref: string, locale: string) {
  const weight = d.weight ? `${d.weight} ${d.weightUnit}` : undefined;
  const pairs: [string, unknown][] = [
    ["Service", d.service], ["Pickup", d.pickup], ["Destination", d.destination], ["Cargo", d.cargo],
    ["Weight", weight], ["Dimensions", d.dimensions], ["Requested date", d.date],
    ["Name", d.name], ["Company", d.company], ["Phone", d.phone], ["Email", d.email], ["Notes", d.notes], ["Site language", locale],
  ];
  return send("quote", {
    ref,
    subject: oneLine(`New quote request ${ref}: ${d.service} (${d.pickup} to ${d.destination})`, 150),
    html: wrap("New quote request", pairs.map(([k, v]) => row(k, v)).join(""), ref),
    text: pairs.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n") + `\nRef ${ref}`,
    replyTo: d.email,
  });
}

export function sendContactEmail(d: ContactData, ref: string, locale: string) {
  const pairs: [string, unknown][] = [
    ["Name", d.name], [d.contactType === "email" ? "Email" : "Phone", d.contact], ["Subject", d.subject], ["Message", d.message], ["Site language", locale],
  ];
  return send("contact", {
    ref,
    subject: oneLine(`Website contact ${ref}: ${d.subject}`, 150),
    html: wrap("New contact message", pairs.map(([k, v]) => row(k, v)).join(""), ref),
    text: pairs.map(([k, v]) => `${k}: ${v}`).join("\n") + `\nRef ${ref}`,
    replyTo: d.contactType === "email" ? d.contact : undefined,
  });
}
