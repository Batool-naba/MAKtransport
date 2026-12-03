export type TurnstileResult = "ok" | "invalid" | "unavailable";

/** Server-side Cloudflare Turnstile verification. Missing secret: skip in dev, fail closed in production. */
export async function verifyTurnstile(token: string | undefined, ip?: string): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[turnstile] TURNSTILE_SECRET_KEY not set; skipping verification (development only).");
      return "ok";
    }
    console.error("[turnstile] TURNSTILE_SECRET_KEY missing in production; failing closed.");
    return "unavailable";
  }
  if (!token) return "invalid";
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip && ip !== "unknown") body.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return "unavailable";
    const data = (await res.json()) as { success?: boolean; "error-codes"?: string[]; hostname?: string };
    if (!data.success) {
      const codes = data["error-codes"] ?? [];
      console.error("[turnstile] verification failed:", codes.join(", "), "hostname:", data.hostname);
      // Config errors (wrong secret / malformed) are our fault, not the visitor's.
      if (codes.includes("invalid-input-secret") || codes.includes("missing-input-secret")) return "unavailable";
      return "invalid";
    }
    return "ok";
  } catch {
    return "unavailable";
  }
}
