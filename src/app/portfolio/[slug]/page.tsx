import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import TextureTitle from "@/components/TextureTitle";
import ProjectCarousel from "@/components/ProjectCarousel";
import { LABEL_BY_VALUE, PORTFOLIO_CATEGORIES } from "@/lib/portfolio";

const BACK_LINK_CLASS =
  "text-2xl underline underline-offset-4 transition-opacity hover:opacity-60";

export default function ProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ from?: string }>;
}) {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 font-serif">
      {/* Pendant la lecture de l'URL, on affiche déjà le lien générique */}
      <Suspense
        fallback={
          <Link href="/portfolio" className={BACK_LINK_CLASS}>
            ← Retour au portfolio
          </Link>
        }
      >
        <BackLink searchParams={searchParams} />
      </Suspense>

      <Suspense fallback={<p className="mt-16 text-2xl">Chargement…</p>}>
        <ProjectContent params={params} />
      </Suspense>
    </main>
  );
}

async function BackLink({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;

  // On ne reprend la valeur que si c'est une vraie catégorie du portfolio
  const key =
    from && Object.hasOwn(PORTFOLIO_CATEGORIES, from) ? from : null;

  return (
    <Link
      href={key ? `/portfolio?categorie=${key}` : "/portfolio"}
      className={BACK_LINK_CLASS}
    >
      ← Retour au portfolio
    </Link>
  );
}

async function ProjectContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = await prisma.project.findUnique({
    where: { slug },
    include: {
      images: { orderBy: { position: "asc" } },
      works: { orderBy: { position: "asc" } },
    },
  });

  if (!project) notFound();

  const slides = project.images.map((img, i) => ({
    url: img.url,
    width: img.width,
    height: img.height,
    alt: `${project.title}, photo ${i + 1}`,
  }));

  return (
    <article className="mt-12">
      {/* 1. Carrousel : en tête de page */}
      <ProjectCarousel slides={slides} />

      {/* 2. Titre et informations */}
      <div className={slides.length > 0 ? "mt-20" : ""}>
        <TextureTitle
          as="h1"
          className="text-5xl font-normal leading-tight md:text-7xl"
        >
          {project.title}
        </TextureTitle>

        <p className="mt-4 text-3xl italic">
          {project.period ? `${project.period}` : ""}
        </p>

        {project.subtitle && (
          <p className="mt-8 max-w-3xl text-2xl italic">{project.subtitle}</p>
        )}

        {project.description && (
          <p className="mt-8 max-w-3xl whitespace-pre-line text-2xl">
            {project.description}
          </p>
        )}
      </div>

      {/* 3. Œuvres présentées */}
      {project.works.length > 0 && (
        <section className="mt-16">
          <h2 className="text-4xl">
            {project.works.length === 1 ? "Œuvre présentée" : "Œuvres présentées"}
          </h2>
          <ul className="mt-8 space-y-10">
            {project.works.map((w) => (
              <li key={w.id} className="max-w-3xl">
                <h3 className="text-3xl uppercase">{w.title}</h3>
                {w.subtitle && (
                  <p className="mt-1 text-2xl italic">{w.subtitle}</p>
                )}
                {w.description && (
                  <p className="mt-3 whitespace-pre-line text-2xl">
                    {w.description}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}