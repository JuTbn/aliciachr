import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { products } from "./products";
import { seedPortfolio } from "./seed-portfolio";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

const exists = (publicPath: string) =>
  fs.existsSync(path.join(process.cwd(), "public", publicPath));

async function seedProducts() {
  let withExtras = 0;

  for (const { productImage = [], ...data } of products) {
    // Signale les fichiers introuvables (photo principale et supplémentaires)
    const missing = [data.imageUrl, ...productImage].filter((f) => !exists(f));
    if (missing.length > 0) {
      console.warn(`⚠️ Produit "${data.slug}", images introuvables :`);
      missing.forEach((f) => console.warn("  -", f));
    }

    // On n'enregistre que les photos supplémentaires qui existent vraiment
    const images = productImage
      .filter(exists)
      .map((url, position) => ({ url, position }));
    if (images.length > 0) withExtras++;

    await prisma.product.upsert({
      where: { slug: data.slug },
      // Les photos supplémentaires sont recréées à chaque seed : pas de doublons
      update: { ...data, images: { deleteMany: {}, create: images } },
      create: { ...data, images: { create: images } },
    });
  }

  console.log(
    `${products.length} produits insérés (${withExtras} avec des photos supplémentaires)`
  );
}

async function main() {
  await seedProducts();
  await seedPortfolio(prisma);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());