"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function CartLink() {
  const { count, ready } = useCart();
  const label = ready && count > 0 ? ` (${count})` : "";

  return (
    <Link
      href="/panier"
      aria-label={
        ready && count > 0
          ? `Panier, ${count} article${count > 1 ? "s" : ""}`
          : "Panier"
      }
      className="fixed right-4 top-4 z-50 bg-paper/90 px-4 py-2 font-serif text-xl shadow-sm backdrop-blur transition-opacity hover:opacity-70"
    >
      Panier{label}
    </Link>
  );
}