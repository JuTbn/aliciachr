"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { removeFromCart, setQuantity, useCart } from "@/lib/cart";
import { SHIPPING, formatPrice } from "@/lib/shop";

const TEXTURE = "/images/boutons/btn-1.jpg";

export default function CartView() {
  const { items, ready, subtotalCents } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function checkout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map(({ slug, quantity }) => ({ slug, quantity })),
        }),
      });
      const data = (await res.json()) as { url?: string; error?: string };

      if (!res.ok || !data.url) {
        setError(
          data.error ?? "Impossible de lancer le paiement. Réessayez dans un instant."
        );
        setLoading(false);
        return;
      }
      // Redirection vers la page de paiement hébergée par Stripe
      window.location.href = data.url;
    } catch {
      setError("Problème de connexion. Réessayez.");
      setLoading(false);
    }
  }

  if (!ready) return <p className="mt-8 text-2xl md:mt-16">Chargement…</p>;

  if (items.length === 0) {
    return (
      <div className="mt-8 md:mt-16">
        <p className="text-xl md:text-2xl">Votre panier est vide.</p>
        <div className="mt-6 md:mt-8">
          <ButtonLink
            href="/catalogue"
            backgroundImage={TEXTURE}
            className="font-serif text-base font-bold md:text-4xl"
          >
            Catalogue
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 md:mt-16">
      <ul className="divide-y divide-shelf border-y border-shelf">
        {items.map((item) => (
          <li
            key={item.slug}
            className="grid grid-cols-[4.5rem_1fr] gap-x-4 gap-y-2 py-4 md:grid-cols-[6rem_1fr_auto_auto] md:items-center md:gap-x-6 md:py-6"
          >
            {/* Image : s'étend sur les deux lignes de la carte sur mobile */}
            <div className="relative row-span-2 h-24 w-[4.5rem] bg-white shadow-sm md:row-span-1 md:h-32 md:w-24">
              <Image
                src={item.imageUrl}
                alt=""
                fill
                sizes="(min-width: 768px) 96px, 72px"
                className="object-contain"
              />
            </div>

            {/* Nom et prix unitaire */}
            <div className="min-w-0">
              <Link
                href={`/catalogue/${item.slug}`}
                className="text-xl leading-tight hover:underline md:text-3xl"
              >
                {item.name}
              </Link>
              <p className="mt-1 text-base italic md:text-xl">
                {formatPrice(item.priceCents)} l&apos;unité
              </p>
            </div>

            {/* Sur mobile : une ligne (quantité à gauche, total à droite).
                Sur bureau, "contents" remet ces deux blocs dans la grille. */}
            <div className="col-start-2 flex items-center justify-between gap-3 md:contents">
              <div className="flex items-center gap-2 md:gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity(item.slug, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                  aria-label={`Retirer un exemplaire de ${item.name}`}
                  className="h-10 w-10 border border-shelf text-xl hover:border-ink disabled:opacity-30 md:text-2xl"
                >
                  −
                </button>
                <span
                  className="w-6 text-center text-xl md:w-8 md:text-2xl"
                  aria-live="polite"
                >
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(item.slug, item.quantity + 1)}
                  disabled={item.quantity >= item.maxQuantity}
                  aria-label={`Ajouter un exemplaire de ${item.name}`}
                  className="h-10 w-10 border border-shelf text-xl hover:border-ink disabled:opacity-30 md:text-2xl"
                >
                  +
                </button>
              </div>

              <div className="text-right">
                <p className="text-2xl md:text-3xl">
                  {formatPrice(item.priceCents * item.quantity)}
                </p>
                <button
                  type="button"
                  onClick={() => removeFromCart(item.slug)}
                  className="mt-0.5 text-base underline underline-offset-4 hover:opacity-60 md:mt-1 md:text-lg"
                >
                  Retirer
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 text-right md:mt-10">
        <p className="text-2xl md:text-3xl">
          Sous-total : {formatPrice(subtotalCents)}
        </p>
        <p className="mt-2 text-base italic md:text-xl">
          Frais de port : {formatPrice(SHIPPING.cents)} (France), ajoutés à
          l&apos;étape du paiement.
        </p>
        <p className="mt-2 text-base md:text-lg">
          <Link href="/cgv" className="underline underline-offset-4">
            Conditions générales de vente
          </Link>
        </p>

        {error && (
          <p role="alert" className="mt-6 text-xl text-red-800 md:text-2xl">
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={checkout}
          disabled={loading}
          className="mt-6 w-full bg-cover bg-center px-8 py-3 text-2xl font-bold transition-opacity hover:opacity-80 disabled:cursor-wait disabled:opacity-50 md:mt-8 md:w-auto md:px-10 md:text-4xl"
          style={{ backgroundImage: `url(${TEXTURE})` }}
        >
          {loading ? "Redirection…" : "Payer"}
        </button>
      </div>
    </div>
  );
}