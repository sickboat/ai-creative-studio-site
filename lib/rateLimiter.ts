const WINDOW = 60_000; // 1 minute
const LIMIT = 5; // 5 requests per IP per minute

const store = new Map<string, { count: number; ts: number }>();

export function rateLimit(ip: string | null): boolean {
  const key = ip || "unknown";
  const now = Date.now();
  const entry = store.get(key);
  if (!entry || now - entry.ts > WINDOW) {
    store.set(key, { count: 1, ts: now });
    return true;
  }
  if (entry.count >= LIMIT) return false;
  entry.count += 1;
  return true;
}
