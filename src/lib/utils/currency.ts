/**
 * Format a number (in kobo) to Nigerian Naira string
 * e.g. 500000 => "₦5,000.00"
 */
export function formatNGN(kobo: number): string {
  const naira = kobo / 100;
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(naira);
}

/**
 * Format a plain naira number (not kobo)
 */
export function formatNaira(naira: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(naira);
}

/**
 * Format a large number compactly: 1500000 => "₦1.5M"
 */
export function formatNGNCompact(naira: number): string {
  if (naira >= 1_000_000) return `₦${(naira / 1_000_000).toFixed(1)}M`;
  if (naira >= 1_000)     return `₦${(naira / 1_000).toFixed(0)}K`;
  return `₦${naira.toLocaleString()}`;
}

/**
 * Generate a receipt reference ID
 */
export function generateRef(): string {
  const ts   = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `CAC-${ts}-${rand}`;
}
