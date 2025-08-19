/*
  Warnings:

  - You are about to drop the column `managerId` on the `Terminal` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Terminal" DROP COLUMN "managerId",
ADD COLUMN     "managerID" INTEGER;
