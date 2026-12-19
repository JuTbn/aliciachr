import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import TextureTitle from "@/components/TextureTitle";
import { PORTFOLIO_CATEGORIES, type PortfolioKey } from "@/lib/portfolio";

// Remplace par une texture PNG à bords déchirés (fond transparent)
const FILTER_TEXTURE = "/images/boutons/btn-1.jpg";

// « Tous » en premier, puis les cinq rubriques
const FILTERS: { key: PortfolioKey | null; label: string }[] = [
  { key: null, label: "Tous" },
  ...(Object.keys(PORTFOLIO_CATEGORIES) as PortfolioKey[]).map((key) => ({
    key,
    label: PORTFOLIO_CATEGORIES[key].label,
  })),
];

export default function PortfolioPage({
  searchParams,
}: {
  searchParams: Promise<{ categorie?: string }>;
}) {
  return (
    <main className="mx-auto max-w-[1800px] px-6 py-16 font-serif">
      <TextureTitle
        as="h1"
        className="text-5xl font-normal uppercase leading-tight md:text-7xl"
      >
        Portfolio
      </TextureTitle>

      <Suspense fallback={<p className="mt-16 text-2xl">Chargement…</p>}>
        <PortfolioContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function PortfolioContent({
  searchParams,
}: {
  searchParams: Promise<{ categorie?: string }>;
}) {
  const { categorie } = await searchParams;

  const activeKey =
    categorie && Object.hasOwn(PORTFOLIO_CATEGORIES, categorie)
      ? (categorie as PortfolioKey)
      : null;

  // Un projet = une tuile, avec sa première photo comme couverture
  const projects = await prisma.project.findMany({
    where: {
      images: { some: {} }, // ignore les projets sans photo
      ...(activeKey
        ? { categories: { has: PORTFOLIO_CATEGORIES[activeKey].value } }
        : {}),
    },
    include: {
      images: { orderBy: { position: "asc" }, take: 1 },
    },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  return (
    <>
      <nav aria-label="Rubriques du portfolio" className="mt-16">
        <ul className="flex flex-wrap items-center gap-x-10 gap-y-6">
          {FILTERS.map(({ key, label }) => {
            const active = key === activeKey;
            return (
              <li key={key ?? "tous"}>
                <Link
                  href={key ? `/portfolio?categorie=${key}` : "/portfolio"}
                  // Évite de remonter en haut de page à chaque changement de filtre
                  scroll={false}
                  aria-current={active ? "true" : undefined}
                  className={`inline-block bg-cover bg-center px-10 py-4 text-2xl transition-opacity ${
                    active
                      ? "font-bold underline underline-offset-4"
                      : "hover:opacity-70"
                  }`}
                  style={{ backgroundImage: `url(${FILTER_TEXTURE})` }}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {projects.length === 0 ? (
        <p className="mt-20 text-2xl">
          Aucun projet dans cette rubrique pour le moment.
        </p>
      ) : (
        <div className="mt-20 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {projects.map((p) => {
            const cover = p.images[0];
            if (!cover) return null;
            return (
              <Link
                key={p.id}
                href={
                  activeKey
                    ? `/portfolio/${p.slug}?from=${activeKey}`
                    : `/portfolio/${p.slug}`
                }
                className="group relative mb-4 block break-inside-avoid overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <Image
                  src={cover.url}
                  alt={p.title}
                  width={cover.width}
                  height={cover.height}
                  sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-end bg-black/40 p-4 text-3xl text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {p.title}
                </span>
              </Link>
            );
          })}
        </div>
      )}

      {activeKey === "spectacles-vivants" && <ExperienceList />}
    </>
  );
}

async function ExperienceList() {
  const experiences = await prisma.experience.findMany({
    orderBy: { sortOrder: "asc" },
  });

  const groups = [
    { kind: "EXPERIENCE", heading: "Autres expériences" },
    { kind: "STAGE", heading: "Stages" },
  ] as const;

  return (
    <section className="mt-24">
      {groups.map(({ kind, heading }) => {
        const items = experiences.filter((e) => e.kind === kind);
        if (items.length === 0) return null;
        return (
          <div key={kind} className="mt-12">
            <h2 className="text-4xl">{heading}</h2>
            <ul className="mt-6 space-y-5 text-2xl">
              {items.map((e) => (
                <li key={e.id}>
                  <p>
                    <span className="uppercase">{e.title}</span>, {e.structure}
                  </p>
                  <p className="italic">
                    {e.period}
                    {e.place ? ` · ${e.place}` : ""} — {e.role}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}