import { Suspense } from "react";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";
import FilterLink from "@/components/FilterLink";
import TextureTitle from "@/components/TextureTitle";

const CATEGORIES = {
  cartes: { value: "CARTE", filter: "Cartes", label: "Carte" },
  "illustrations-couleurs": {
    value: "ILLUSTRATION_COULEUR",
    filter: "Illustrations couleurs",
    label: "Illustration couleur",
  },
  "illustrations-noir-et-blanc": {
    value: "ILLUSTRATION_NB",
    filter: "Illustrations noir et blanc",
    label: "Illustration noir & blanc",
  },
  "livre-de-coloriage": {
    value: "LIVRE_COLORIAGE",
    filter: "Livre de coloriage",
    label: "Livre de coloriage",
  },
} as const;

type CategoryKey = keyof typeof CATEGORIES;

const LABEL_BY_VALUE = Object.fromEntries(
  Object.values(CATEGORIES).map((c) => [c.value, c.label])
);

// La page elle-même ne lit rien de dynamique : elle peut être préparée à l'avance
export default function CataloguePage({
  searchParams,
}: {
  searchParams: Promise<{ categorie?: string }>;
}) {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      {/* En-tête */}
      <header className="grid items-center gap-10 md:grid-cols-[2fr_1fr]">
        <div>
          <TextureTitle
            as="h1"
            className="font-serif text-5xl font-normal leading-tight md:text-7xl"
          >
            Mes créations
          </TextureTitle>
          <p className="mt-8 max-w-4xl font-serif text-2xl font-normal">
            Vous pouvez retrouver tous mes dessins en vente ici ! Ces dessins
            sont des séries limitées. Une fois la série complètement vendue,
            elle ne sera plus réimprimée. En ce qui concerne les cartes, elles
            ne sont pas numérotées, donc en nombre illimité.
          </p>
        </div>

        {/* Dessin décoratif (optionnel) */}
        <Image
          src="/images/site/renard.png"
          alt=""
          width={600}
          height={800}
          className="mx-auto hidden h-auto w-64 md:block"
        />
      </header>

      <Suspense
        fallback={<p className="mt-16 font-serif text-2xl">Chargement…</p>}
      >
        <CatalogueContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

// Ici : lecture de l'URL + appel à Prisma, donc contenu dynamique
async function CatalogueContent({
  searchParams,
}: {
  searchParams: Promise<{ categorie?: string }>;
}) {
  const { categorie } = await searchParams;

  const activeKey =
    categorie && Object.hasOwn(CATEGORIES, categorie)
      ? (categorie as CategoryKey)
      : undefined;

  const products = await prisma.product.findMany({
    where: activeKey ? { category: CATEGORIES[activeKey].value } : undefined,
    orderBy: { createdAt: "asc" },
  });

  return (
    <>
      <nav aria-label="Catégories" className="mt-20">
        <p className="mb-4 font-serif text-xl">Catégorie</p>
        <ul className="flex flex-wrap items-center gap-4">
          <FilterLink href="/catalogue" active={!activeKey} scroll={false}>
            Toutes
          </FilterLink>
          {(Object.keys(CATEGORIES) as CategoryKey[]).map((key) => (
            <FilterLink
              key={key}
              href={`/catalogue?categorie=${key}`}
              active={activeKey === key}
              scroll={false}
            >
              {CATEGORIES[key].filter}
            </FilterLink>
          ))}
        </ul>
      </nav>

      {products.length === 0 ? (
        <p className="mt-20 font-serif text-2xl">
          Aucune création dans cette catégorie pour le moment.
        </p>
      ) : (
        <div className="mt-20 grid gap-x-10 gap-y-24 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              slug={p.slug}
              name={p.name}
              categoryLabel={LABEL_BY_VALUE[p.category]}
              priceCents={p.priceCents}
              imageUrl={p.imageUrl}
              soldOut={p.isLimited && p.stock === 0}
            />
          ))}
        </div>
      )}
    </>
  );
}