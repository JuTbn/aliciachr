/*
  Warnings:

  - You are about to drop the column `coverHeight` on the `Project` table. All the data in the column will be lost.
  - You are about to drop the column `coverUrl` on the `Project` table. All the data in the column will be lost.
  - You are about to drop the column `coverWidth` on the `Project` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "ExperienceKind" AS ENUM ('EXPERIENCE', 'STAGE');

-- AlterTable
ALTER TABLE "Project" DROP COLUMN "coverHeight",
DROP COLUMN "coverUrl",
DROP COLUMN "coverWidth",
ADD COLUMN     "period" TEXT,
ADD COLUMN     "subtitle" TEXT;

-- AlterTable
ALTER TABLE "ProjectImage" ADD COLUMN     "inMosaic" BOOLEAN NOT NULL DEFAULT true;

-- CreateTable
CREATE TABLE "ProjectWork" (
    "id" SERIAL NOT NULL,
    "projectId" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "subtitle" TEXT,
    "description" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "ProjectWork_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Experience" (
    "id" SERIAL NOT NULL,
    "kind" "ExperienceKind" NOT NULL,
    "title" TEXT NOT NULL,
    "structure" TEXT NOT NULL,
    "place" TEXT,
    "period" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "Experience_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "ProjectWork" ADD CONSTRAINT "ProjectWork_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;
