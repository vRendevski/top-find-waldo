/*
  Warnings:

  - Added the required column `title` to the `Scene` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Scene" ADD COLUMN     "title" TEXT NOT NULL;
