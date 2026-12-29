import type { BikeSlug } from "@/lib/assets";

export interface CartLine {
  slug: BikeSlug;
  quantity: number;
}

export const CART_KEY = "velocity-demo-cart";
export const MAX_QUANTITY = 9;

const KNOWN: Record<BikeSlug, true> = {
  "aero-vector": true,
  "trail-rift": true,
  "urban-flow": true,
  "e-line-pulse": true,
};

const isSlug = (value: unknown): value is BikeSlug => typeof value === "string" && Object.hasOwn(KNOWN, value);

const clamp = (quantity: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.trunc(quantity)));

/** Storage is user-editable: anything unexpected is dropped, never trusted. */
export function parseCart(raw: string | null): CartLine[] {
  if (!raw) return [];
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(data)) return [];

  const lines = new Map<BikeSlug, CartLine>();
  for (const entry of data as unknown[]) {
    if (typeof entry !== "object" || entry === null) continue;
    const { slug, quantity } = entry as Record<string, unknown>;
    if (!isSlug(slug) || typeof quantity !== "number" || !Number.isFinite(quantity) || quantity < 1) continue;
    if (!lines.has(slug)) lines.set(slug, { slug, quantity: clamp(quantity) });
  }
  return [...lines.values()];
}

export function addLine(lines: CartLine[], slug: BikeSlug): CartLine[] {
  return lines.some((line) => line.slug === slug)
    ? lines.map((line) => (line.slug === slug ? { slug, quantity: clamp(line.quantity + 1) } : line))
    : [...lines, { slug, quantity: 1 }];
}

export function setQuantity(lines: CartLine[], slug: BikeSlug, quantity: number): CartLine[] {
  return lines.map((line) => (line.slug === slug ? { slug, quantity: clamp(quantity) } : line));
}

export function removeLine(lines: CartLine[], slug: BikeSlug): CartLine[] {
  return lines.filter((line) => line.slug !== slug);
}

export function countItems(lines: CartLine[]): number {
  return lines.reduce((total, line) => total + line.quantity, 0);
}
