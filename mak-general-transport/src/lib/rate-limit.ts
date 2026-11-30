/**
 * In-memory fixed-window rate limiter.
 * NOTE: state is PER SERVER INSTANCE (and resets on cold start). On serverless/multi-instance
 * hosting it is only a best-effort speed bump. Upgrade path: swap `rateLimit` internals for a
 * managed store (Upstash Redis / Vercel KV / Cloudflare rate-limiting rules) keeping the same signature.
 */
const buckets = new Map<string, { count: number; reset: number }>();

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60_000): { ok: boolean; retryAfter: number } {
  const now = Date.now();
  if (buckets.size > 5000) for (const [k, v] of buckets) if (v.reset < now) buckets.delete(k);
  const b = buckets.get(key);
  if (!b || b.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return { ok: true, retryAfter: 0 };
  }
  b.count++;
  return b.count > limit ? { ok: false, retryAfter: Math.ceil((b.reset - now) / 1000) } : { ok: true, retryAfter: 0 };
}
