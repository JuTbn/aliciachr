import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import type { PrismaClient } from "../src/generated/prisma/client";
import { projects, experiences } from "./portfolio-data";

function publicFile(publicPath: string) {
  return path.join(process.cwd(), "public", publicPath);
}

function dimensions(publicPath: string) {
  const { width, height } = imageSize(fs.readFileSync(publicFile(publicPath)));
  if (!width || !height) throw new Error(`Taille illisible : ${publicPath}`);
  return { width, height };
}

export async function seedPortfolio(prisma: PrismaClient) {
  for (const [index, p] of projects.entries()) {
    const files = p.images ?? [];
    const missing = files.filter((f) => !fs.existsSync(publicFile(f)));
    if (missing.length > 0) {
      console.warn(`⚠️ Projet "${p.slug}", images introuvables :`);
      missing.forEach((f) => console.warn("  -", f));
    }

    // Le texte est inséré même si les photos ne sont pas encore prêtes
    const images = files
      .filter((f) => fs.existsSync(publicFile(f)))
      .map((url, position) => ({ url, position, ...dimensions(url) }));

    const works = (p.works ?? []).map((w, position) => ({
      title: w.title,
      subtitle: w.subtitle ?? null,
      description: w.description ?? null,
      position,
    }));

    const data = {
      title: p.title,
      subtitle: p.subtitle ?? null,
      categories: p.categories,
      period: p.period ?? null,
      year: p.year ?? null,
      description: p.description ?? null,
      sortOrder: index,
    };

    await prisma.project.upsert({
      where: { slug: p.slug },
      // Images et œuvres sont recréées à chaque seed : pas de doublons
      update: {
        ...data,
        images: { deleteMany: {}, create: images },
        works: { deleteMany: {}, create: works },
      },
      create: {
        slug: p.slug,
        ...data,
        images: { create: images },
        works: { create: works },
      },
    });
  }
  console.log(`${projects.length} projets insérés`);

  await prisma.experience.deleteMany();
  await prisma.experience.createMany({
    data: experiences.map((e, sortOrder) => ({
      ...e,
      place: e.place ?? null,
      sortOrder,
    })),
  });
  console.log(`${experiences.length} expériences insérées`);
}