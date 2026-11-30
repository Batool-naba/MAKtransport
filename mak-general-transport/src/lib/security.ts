import { NextResponse } from "next/server";
import { rateLimit } from "./rate-limit";

export const MAX_BODY_BYTES = 16 * 1024;

export function clientIp(req: Request): string {
  const xf = req.headers.get("x-forwarded-for");
  return (xf?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown").slice(0, 64);
}

/** Origin must match this request's host or the configured SITE_URL. */
export function originAllowed(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return process.env.NODE_ENV !== "production";
  let oh: string;
  try { oh = new URL(origin).host; } catch { return false; }
  const hosts = new Set<string>();
  const h = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (h) hosts.add(h);
  try { if (process.env.SITE_URL) hosts.add(new URL(process.env.SITE_URL).host); } catch { /* ignore */ }
  return hosts.has(oh);
}

export const json = (body: unknown, status = 200, headers?: Record<string, string>) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

/** Common gate: origin, content-type, rate limit, bounded JSON body. Returns parsed body or a Response. */
export async function guard(req: Request, route: string): Promise<{ body: unknown; ip: string } | Response> {
  if (!originAllowed(req)) return json({ ok: false, code: "origin" }, 403);
  const ip = clientIp(req);
  const rl = rateLimit(`${route}:${ip}`);
  if (!rl.ok) return json({ ok: false, code: "rate" }, 429, { "Retry-After": String(rl.retryAfter) });
  if (!(req.headers.get("content-type") || "").toLowerCase().includes("application/json"))
    return json({ ok: false, code: "validation" }, 400);
  const len = Number(req.headers.get("content-length") || 0);
  if (len > MAX_BODY_BYTES) return json({ ok: false, code: "validation" }, 400);
  let raw: string;
  try { raw = await req.text(); } catch { return json({ ok: false, code: "validation" }, 400); }
  if (raw.length > MAX_BODY_BYTES) return json({ ok: false, code: "validation" }, 400);
  try { return { body: JSON.parse(raw), ip }; } catch { return json({ ok: false, code: "validation" }, 400); }
}

export function escapeHtml(v: unknown): string {
  const map: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(v ?? "").replace(/[&<>"']/g, (c) => map[c]);
}
/** Strip CR/LF/control chars for headers/subjects. */
export const oneLine = (v: string, max = 120) => v.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);
