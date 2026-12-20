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

  if (!ready) return <p className="mt-16 text-2xl">Chargement…</p>;

  if (items.length === 0) {
    return (
      <div className="mt-16">
        <p className="text-2xl">Votre panier est vide.</p>
        <div className="mt-8">
          <ButtonLink
            href="/catalogue"
            backgroundImage={TEXTURE}
            className="text-4xl font-bold font-serif"
          >
            Mes créations
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-16">
      <ul className="divide-y divide-shelf border-y border-shelf">
        {items.map((item) => (
          <li
            key={item.slug}
            className="grid grid-cols-[6rem_1fr] items-center gap-x-6 gap-y-3 py-6 md:grid-cols-[6rem_1fr_auto_auto]"
          >
            <div className="flex h-32 w-24 items-end justify-center">
              <Image
                src={item.imageUrl}
                alt={item.name}
                width={192}
                height={192}
                sizes="96px"
                className="h-auto max-h-32 w-auto max-w-24 object-contain object-bottom shadow-sm"
              />
            </div>

            <div>
              <Link
                href={`/catalogue/${item.slug}`}
                className="text-3xl hover:underline"
              >
                {item.name}
              </Link>
              <p className="mt-1 text-xl italic">
                {formatPrice(item.priceCents)} l&apos;unité
              </p>
            </div>

            <div className="col-span-2 flex items-center gap-3 md:col-span-1">
              <button
                type="button"
                onClick={() => setQuantity(item.slug, item.quantity - 1)}
                disabled={item.quantity <= 1}
                aria-label={`Retirer un exemplaire de ${item.name}`}
                className="h-10 w-10 border border-shelf text-2xl hover:border-ink disabled:opacity-30"
              >
                −
              </button>
              <span className="w-8 text-center text-2xl" aria-live="polite">
                {item.quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(item.slug, item.quantity + 1)}
                disabled={item.quantity >= item.maxQuantity}
                aria-label={`Ajouter un exemplaire de ${item.name}`}
                className="h-10 w-10 border border-shelf text-2xl hover:border-ink disabled:opacity-30"
              >
                +
              </button>
            </div>

            <div className="col-span-2 text-right md:col-span-1">
              <p className="text-3xl">
                {formatPrice(item.priceCents * item.quantity)}
              </p>
              <button
                type="button"
                onClick={() => removeFromCart(item.slug)}
                className="mt-1 text-lg underline underline-offset-4 hover:opacity-60"
              >
                Retirer
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-10 text-right">
        <p className="text-3xl">Sous-total : {formatPrice(subtotalCents)}</p>
        <p className="mt-2 text-xl italic">
          Frais de port : {formatPrice(SHIPPING.cents)} (France), ajoutés à l&apos;étape du
          paiement.
        </p>
        <p className="mt-2 text-lg">
          <Link href="/cgv" className="underline underline-offset-4">
            Conditions générales de vente
          </Link>
        </p>

        {error && (
          <p role="alert" className="mt-6 text-2xl text-red-800">
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={checkout}
          disabled={loading}
          className="mt-8 bg-cover bg-center px-10 py-3 text-4xl font-bold transition-opacity hover:opacity-80 disabled:cursor-wait disabled:opacity-50"
          style={{ backgroundImage: `url(${TEXTURE})` }}
        >
          {loading ? "Redirection…" : "Payer"}
        </button>
      </div>
    </div>
  );
}