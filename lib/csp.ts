
export function buildCSP() {
  const policy = [
    ["default-src", ["'self'"]],
    // Allow inline styles for Tailwind's injected styles; consider hashing in prod
    ["style-src", ["'self'", "'unsafe-inline'"]],
    // Allow Next.js scripts; tighten by adding nonces/hashes per route if needed
    ["script-src", ["'self'", "'unsafe-inline'"]],
    ["img-src", ["'self'", "data:", "blob:", "https:"]],
    ["font-src", ["'self'", "https:", "data:"]],
    ["connect-src", ["'self'", "https:"]],
    ["frame-ancestors", ["'self'"]],
    ["object-src", ["'none'"]],
    ["base-uri", ["'self'"]],
    ["form-action", ["'self'"]]
  ] as const;

  return policy.map(([k, v]) => `${k} ${v.join(" ")}`).join("; ");
}
