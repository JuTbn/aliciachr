import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import TextureTitle from "@/components/TextureTitle";
import { LABEL_BY_VALUE } from "@/lib/portfolio";

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16 font-serif">
      <Link
        href="/portfolio"
        className="text-2xl underline underline-offset-4 transition-opacity hover:opacity-60"
      >
        ← Retour au portfolio
      </Link>

      <Suspense fallback={<p className="mt-16 text-2xl">Chargement…</p>}>
        <ProjectContent params={params} />
      </Suspense>
    </main>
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

  return (
    <article className="mt-16">
      <TextureTitle
        as="h1"
        className="text-5xl font-normal leading-tight md:text-7xl"
      >
        {project.title}
      </TextureTitle>

      <p className="mt-4 text-3xl italic">
        {project.categories.map((c) => LABEL_BY_VALUE[c]).join(" · ")}
        {project.period ? ` — ${project.period}` : ""}
      </p>

      {project.subtitle && (
        <p className="mt-8 max-w-3xl text-2xl">{project.subtitle}</p>
      )}

      {project.description && (
        <p className="mt-8 max-w-3xl whitespace-pre-line text-2xl">
          {project.description}
        </p>
      )}

      {project.works.length > 0 && (
        <section className="mt-16">
          <h2 className="text-4xl">Œuvres présentées</h2>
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

      {project.images.length > 0 && (
        <div className="mt-16 space-y-6">
          {project.images.map((img, i) => (
            <Image
              key={img.id}
              src={img.url}
              alt={`${project.title}, photo ${i + 1}`}
              width={img.width}
              height={img.height}
              priority={i === 0}
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="h-auto w-full max-w-5xl"
            />
          ))}
        </div>
      )}
    </article>
  );
}