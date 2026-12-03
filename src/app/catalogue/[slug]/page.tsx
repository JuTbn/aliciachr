import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ButtonLink } from "@/components/Button";
import TextureTitle from "@/components/TextureTitle";

const CATEGORY_LABELS: Record<string, string> = {
  CARTE: "Carte",
  ILLUSTRATION_COULEUR: "Illustration couleur",
  ILLUSTRATION_NB: "Illustration noir & blanc",
  LIVRE_COLORIAGE: "Livre de coloriage",
};

// Même texture que les boutons de l'accueil
const TEXTURE = "/images/boutons/btn-1.jpg";

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 font-serif">
      <Link
        href="/catalogue"
        className="text-2xl underline underline-offset-4 transition-opacity hover:opacity-60"
      >
        ← Retour au catalogue
      </Link>

      <Suspense fallback={<p className="mt-16 text-2xl">Chargement…</p>}>
        <ProductContent params={params} />
      </Suspense>
    </main>
  );
}

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({ where: { slug } });

  // Aucun produit avec ce slug : affiche la page 404
  if (!product) notFound();

  const price = (product.priceCents / 100).toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
  });

  const soldOut = product.isLimited && product.stock === 0;
  const categoryLabel = CATEGORY_LABELS[product.category];

  return (
    <article className="mt-16 grid items-center gap-16 md:grid-cols-2">
      {/* Visuel posé sur l'étagère grise */}
      <div className="relative flex h-[36rem] items-end justify-center">
        <div className="absolute inset-x-0 bottom-0 h-20 bg-shelf" />
        <div className="relative mb-10 h-full w-96 max-w-full bg-white shadow-md">
          <Image
            src={product.imageUrl}
            alt={`${product.name}, ${categoryLabel.toLowerCase()}`}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-contain"
          />
        </div>
      </div>

      {/* Informations */}
      <div>
        {/* Titre avec la bande texturée de la maquette */}
        <TextureTitle
            as="h1"
            className="font-serif text-5xl font-normal leading-tight md:text-7xl"
            >
            {product.name}
        </TextureTitle>

        <p className="mt-4 text-3xl italic">{categoryLabel}</p>

        {product.description && (
          <p className="mt-10 max-w-xl text-2xl">{product.description}</p>
        )}

        <dl className="mt-10 space-y-2 text-2xl">
          {product.size && (
            <div className="flex gap-3">
              <dt>Format :</dt>
              <dd>{product.size}</dd>
            </div>
          )}
          {product.isLimited && product.stock !== null && !soldOut && (
            <div className="flex gap-3">
              <dt>Série limitée :</dt>
              <dd>
                {product.stock} exemplaire{product.stock > 1 ? "s" : ""}{" "}
                restant{product.stock > 1 ? "s" : ""}
              </dd>
            </div>
          )}
        </dl>

        <p className="mt-12 text-6xl">{soldOut ? "Épuisé" : price}</p>

        {/* TODO : brancher sur le panier (étape suivante) */}
        <ButtonLink
          href="/contact"
          backgroundImage="/images/boutons/btn-1.jpg"
          className="text-2xl font-bold font-serif"
        >
          Ajouter au panier
        </ButtonLink>
      </div>
    </article>
  );
}