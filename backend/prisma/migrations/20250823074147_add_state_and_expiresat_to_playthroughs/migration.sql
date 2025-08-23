/*
  Warnings:

  - You are about to drop the column `active` on the `Playthrough` table. All the data in the column will be lost.
  - Added the required column `expiresAt` to the `Playthrough` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."PlaythroughState" AS ENUM ('ACTIVE', 'FINISHED', 'EXPIRED');

-- AlterTable
ALTER TABLE "public"."Playthrough" DROP COLUMN "active",
ADD COLUMN     "expiresAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "state" "public"."PlaythroughState" NOT NULL DEFAULT 'ACTIVE';
