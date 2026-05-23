/**
 * Lightweight in-memory rate limiter (fine for single-instance dev / Vercel
 * serverless when paired with edge cache). For production scale, swap with
 * Upstash Redis or Vercel KV.
 */
type Entry = { count: number; reset: number };
const store = new Map<string, Entry>();

export interface RateLimitOptions {
  windowMs: number;
  max: number;
}

export function rateLimit(key: string, opts: RateLimitOptions = { windowMs: 60_000, max: 30 }) {
  const now = Date.now();
  const e = store.get(key);
  if (!e || e.reset < now) {
    store.set(key, { count: 1, reset: now + opts.windowMs });
    return { ok: true, remaining: opts.max - 1, reset: now + opts.windowMs };
  }
  if (e.count >= opts.max) {
    return { ok: false, remaining: 0, reset: e.reset };
  }
  e.count += 1;
  return { ok: true, remaining: opts.max - e.count, reset: e.reset };
}

export function ipFromRequest(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "anon";
}
