"use client";

import { useState } from "react";
import Link from "next/link";
import { addToCart, useCart } from "@/lib/cart";

type Props = {
  slug: string;
  name: string;
  priceCents: number;
  imageUrl: string;
  maxQuantity: number;
  soldOut: boolean;
  texture: string;
};

export default function AddToCartButton({
  slug,
  name,
  priceCents,
  imageUrl,
  maxQuantity,
  soldOut,
  texture,
}: Props) {
  const { items } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const inCart = items.find((i) => i.slug === slug)?.quantity ?? 0;
  const atMax = inCart >= maxQuantity;

  function handleClick() {
    addToCart({ slug, name, priceCents, imageUrl, maxQuantity });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2500);
  }

  return (
    <div className="mt-10">
      <button
        type="button"
        onClick={handleClick}
        disabled={soldOut || atMax}
        className="bg-cover bg-center px-3 py-1.5 md:px-6 md:py-2 text-4xl font-bold transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
        style={{ backgroundImage: `url(${texture})` }}
      >
        {soldOut ? "Épuisé" : atMax ? "Maximum atteint" : "Ajouter au panier"}
      </button>

      <p aria-live="polite" className="mt-4 min-h-8 text-2xl italic">
        {justAdded ? "Ajouté au panier ✓" : ""}
      </p>

      {inCart > 0 && (
        <Link href="/panier" className="text-2xl underline underline-offset-4">
          Voir mon panier ({inCart})
        </Link>
      )}
    </div>
  );
}