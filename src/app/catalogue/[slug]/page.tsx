import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import TextureTitle from "@/components/TextureTitle";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCarousel from "@/components/ProductCarousel";
import { MAX_PER_ITEM, formatPrice } from "@/lib/shop";

const CATEGORY_LABELS: Record<string, string> = {
  CARTE: "Carte",
  ILLUSTRATION_COULEUR: "Illustration couleur",
  ILLUSTRATION_NB: "Illustration noir & blanc",
  LIVRE_COLORIAGE: "Livre de coloriage",
};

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

  const product = await prisma.product.findUnique({
    where: { slug },
    include: { images: { orderBy: { position: "asc" } } },
  });
  if (!product) notFound();

  const soldOut = product.isLimited && product.stock === 0;
  const categoryLabel = CATEGORY_LABELS[product.category];
  const maxQuantity = Math.min(product.stock ?? MAX_PER_ITEM, MAX_PER_ITEM);

  // Photo principale d'abord, puis les photos supplémentaires
  const urls = [product.imageUrl, ...product.images.map((img) => img.url)];
  const slides = urls.map((url, i) => ({
    url,
    alt:
      urls.length > 1
        ? `${product.name}, ${categoryLabel.toLowerCase()}, photo ${i + 1}`
        : `${product.name}, ${categoryLabel.toLowerCase()}`,
  }));

  return (
    <article className="mt-16 grid items-center gap-16 md:grid-cols-2">
      {/* Photos du produit */}
      <ProductCarousel slides={slides} />

      {/* Informations */}
      <div>
        <TextureTitle
          as="h1"
          className="text-5xl font-normal leading-tight md:text-7xl"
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

        <p className="mt-12 text-6xl">
          {soldOut ? "Épuisé" : formatPrice(product.priceCents)}
        </p>

        <AddToCartButton
          slug={product.slug}
          name={product.name}
          priceCents={product.priceCents}
          imageUrl={product.imageUrl}
          maxQuantity={maxQuantity}
          soldOut={soldOut}
          texture={TEXTURE}
        />
      </div>
    </article>
  );
}