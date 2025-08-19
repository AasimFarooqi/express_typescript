/*
  Warnings:

  - You are about to drop the column `companyId` on the `Terminal` table. All the data in the column will be lost.
  - Added the required column `companyID` to the `Terminal` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."Terminal" DROP CONSTRAINT "Terminal_companyId_fkey";

-- AlterTable
ALTER TABLE "public"."Terminal" DROP COLUMN "companyId",
ADD COLUMN     "companyID" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."Terminal" ADD CONSTRAINT "Terminal_companyID_fkey" FOREIGN KEY ("companyID") REFERENCES "public"."Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
