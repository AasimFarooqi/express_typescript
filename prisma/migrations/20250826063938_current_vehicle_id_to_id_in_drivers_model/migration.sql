/*
  Warnings:

  - You are about to drop the column `currentVehicleID` on the `Driver` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."Driver" DROP CONSTRAINT "Driver_currentVehicleID_fkey";

-- AlterTable
ALTER TABLE "public"."Driver" DROP COLUMN "currentVehicleID",
ADD COLUMN     "currentVehicleId" INTEGER;

-- AddForeignKey
ALTER TABLE "public"."Driver" ADD CONSTRAINT "Driver_currentVehicleId_fkey" FOREIGN KEY ("currentVehicleId") REFERENCES "public"."Vehicle"("id") ON DELETE SET NULL ON UPDATE CASCADE;
