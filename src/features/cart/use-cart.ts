"use client";

import { useSyncExternalStore } from "react";
import type { BikeSlug } from "@/lib/assets";
import { addLine, CART_KEY, countItems, parseCart, removeLine, setQuantity, type CartLine } from "./store";

const EMPTY: CartLine[] = [];
const listeners = new Set<() => void>();
let current: CartLine[] | undefined;

function read(): CartLine[] {
  if (!current) {
    try {
      current = parseCart(window.localStorage.getItem(CART_KEY));
    } catch {
      current = EMPTY; // storage blocked: the cart still works for this visit
    }
  }
  return current;
}

function write(next: CartLine[]) {
  current = next;
  try {
    window.localStorage.setItem(CART_KEY, JSON.stringify(next));
  } catch {
    // same as above: keep the in-memory cart
  }
  listeners.forEach((notify) => notify());
}

function onStorage(event: StorageEvent) {
  if (event.key !== CART_KEY && event.key !== null) return;
  current = undefined;
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

export const cart = {
  add: (slug: BikeSlug) => write(addLine(read(), slug)),
  setQuantity: (slug: BikeSlug, quantity: number) => write(setQuantity(read(), slug, quantity)),
  remove: (slug: BikeSlug) => write(removeLine(read(), slug)),
  clear: () => write([]),
};

export function useCart(): { lines: CartLine[]; count: number } {
  const lines = useSyncExternalStore(subscribe, read, () => EMPTY);
  return { lines, count: countItems(lines) };
}
