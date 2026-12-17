import { useSyncExternalStore } from "react";

export type CartItem = {
  slug: string;
  name: string;
  priceCents: number;
  imageUrl: string;
  quantity: number;
  maxQuantity: number;
};

const STORAGE_KEY = "aliciachr-cart-v1";
const EMPTY: CartItem[] = [];

let cache: CartItem[] | null = null;
const listeners = new Set<() => void>();

function isCartItem(v: unknown): v is CartItem {
  if (typeof v !== "object" || v === null) return false;
  const o = v as Record<string, unknown>;
  return (
    typeof o.slug === "string" &&
    typeof o.name === "string" &&
    typeof o.imageUrl === "string" &&
    Number.isInteger(o.priceCents) &&
    Number.isInteger(o.quantity) &&
    (o.quantity as number) > 0 &&
    Number.isInteger(o.maxQuantity) &&
    (o.maxQuantity as number) > 0
  );
}

function read(): CartItem[] {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cache = Array.isArray(parsed) ? parsed.filter(isCartItem) : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: CartItem[]) {
  cache = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // stockage indisponible (navigation privée...) : le panier reste en mémoire
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Synchronise plusieurs onglets ouverts
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function addToCart(item: Omit<CartItem, "quantity">, quantity = 1) {
  const items = read();
  const exists = items.some((i) => i.slug === item.slug);
  write(
    exists
      ? items.map((i) =>
          i.slug === item.slug
            ? { ...item, quantity: Math.min(i.quantity + quantity, item.maxQuantity) }
            : i
        )
      : [...items, { ...item, quantity: Math.min(quantity, item.maxQuantity) }]
  );
}

export function setQuantity(slug: string, quantity: number) {
  write(
    read().map((i) =>
      i.slug === slug
        ? { ...i, quantity: Math.min(Math.max(quantity, 1), i.maxQuantity) }
        : i
    )
  );
}

export function removeFromCart(slug: string) {
  write(read().filter((i) => i.slug !== slug));
}

export function clearCart() {
  write([]);
}

const noopSubscribe = () => () => {};

export function useCart() {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);
  // false côté serveur et pendant l'hydratation, true ensuite
  const ready = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const count = items.reduce((n, i) => n + i.quantity, 0);
  const subtotalCents = items.reduce((n, i) => n + i.quantity * i.priceCents, 0);

  return { items, ready, count, subtotalCents };
}