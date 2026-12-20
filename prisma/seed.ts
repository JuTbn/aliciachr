import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { products } from "./products";
import { seedPortfolio } from "./seed-portfolio";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

// RESET_STOCK=1 npx prisma db seed : remet les stocks en cours à leur valeur de départ
const RESET_STOCK = process.env.RESET_STOCK === "1";

const exists = (publicPath: string) =>
  fs.existsSync(path.join(process.cwd(), "public", publicPath));

async function seedProducts() {
  let withExtras = 0;

  for (const {
    productImage = [],
    initialStock,
    stock,
    ...rest
  } of products) {
    // Signale les fichiers introuvables (photo principale et supplémentaires)
    const missing = [rest.imageUrl, ...productImage].filter((f) => !exists(f));
    if (missing.length > 0) {
      console.warn(`⚠️ Produit "${rest.slug}", images introuvables :`);
      missing.forEach((f) => console.warn("  -", f));
    }

    // On n'enregistre que les photos supplémentaires qui existent vraiment
    const images = productImage
      .filter(exists)
      .map((url, position) => ({ url, position }));
    if (images.length > 0) withExtras++;

    // Tirage : égal au stock de départ si non précisé
    const edition = initialStock ?? stock;
    const common = { ...rest, initialStock: edition };

    await prisma.product.upsert({
      where: { slug: rest.slug },
      update: {
        ...common,
        // Le stock en cours évolue avec les ventes : on ne l'écrase que sur demande
        ...(RESET_STOCK ? { stock } : {}),
        // Les photos supplémentaires sont recréées à chaque seed : pas de doublons
        images: { deleteMany: {}, create: images },
      },
      create: { ...common, stock, images: { create: images } },
    });
  }

  console.log(
    `${products.length} produits insérés (${withExtras} avec des photos supplémentaires)` +
      (RESET_STOCK ? ", stocks en cours réinitialisés" : "")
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