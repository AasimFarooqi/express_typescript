/*
  Warnings:

  - You are about to drop the column `companyID` on the `Driver` table. All the data in the column will be lost.
  - You are about to drop the column `employeeID` on the `Driver` table. All the data in the column will be lost.
  - You are about to drop the column `terminalID` on the `Driver` table. All the data in the column will be lost.
  - You are about to drop the column `userID` on the `Driver` table. All the data in the column will be lost.
  - You are about to drop the column `companyID` on the `DriverDocument` table. All the data in the column will be lost.
  - You are about to drop the column `driverID` on the `DriverDocument` table. All the data in the column will be lost.
  - You are about to drop the column `companyID` on the `Terminal` table. All the data in the column will be lost.
  - You are about to drop the column `managerID` on the `Terminal` table. All the data in the column will be lost.
  - You are about to drop the column `companyID` on the `Vehicle` table. All the data in the column will be lost.
  - You are about to drop the column `terminalID` on the `Vehicle` table. All the data in the column will be lost.
  - You are about to drop the column `typeID` on the `Vehicle` table. All the data in the column will be lost.
  - You are about to drop the column `companyID` on the `VehicleAssignment` table. All the data in the column will be lost.
  - You are about to drop the column `driverID` on the `VehicleAssignment` table. All the data in the column will be lost.
  - You are about to drop the column `vehicleID` on the `VehicleAssignment` table. All the data in the column will be lost.
  - You are about to drop the column `companyID` on the `VehicleType` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[userId]` on the table `Driver` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[employeeId]` on the table `Driver` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `companyId` to the `Driver` table without a default value. This is not possible if the table is not empty.
  - Added the required column `employeeId` to the `Driver` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `Driver` table without a default value. This is not possible if the table is not empty.
  - Added the required column `companyId` to the `DriverDocument` table without a default value. This is not possible if the table is not empty.
  - Added the required column `driverId` to the `DriverDocument` table without a default value. This is not possible if the table is not empty.
  - Added the required column `companyId` to the `Terminal` table without a default value. This is not possible if the table is not empty.
  - Added the required column `companyId` to the `Vehicle` table without a default value. This is not possible if the table is not empty.
  - Added the required column `terminalId` to the `Vehicle` table without a default value. This is not possible if the table is not empty.
  - Added the required column `companyId` to the `VehicleAssignment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `driverId` to the `VehicleAssignment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `vehicleId` to the `VehicleAssignment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `companyId` to the `VehicleType` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."Driver" DROP CONSTRAINT "Driver_companyID_fkey";

-- DropForeignKey
ALTER TABLE "public"."Driver" DROP CONSTRAINT "Driver_terminalID_fkey";

-- DropForeignKey
ALTER TABLE "public"."Driver" DROP CONSTRAINT "Driver_userID_fkey";

-- DropForeignKey
ALTER TABLE "public"."DriverDocument" DROP CONSTRAINT "DriverDocument_companyID_fkey";

-- DropForeignKey
ALTER TABLE "public"."DriverDocument" DROP CONSTRAINT "DriverDocument_driverID_fkey";

-- DropForeignKey
ALTER TABLE "public"."Terminal" DROP CONSTRAINT "Terminal_companyID_fkey";

-- DropForeignKey
ALTER TABLE "public"."Terminal" DROP CONSTRAINT "Terminal_managerID_fkey";

-- DropForeignKey
ALTER TABLE "public"."Vehicle" DROP CONSTRAINT "Vehicle_companyID_fkey";

-- DropForeignKey
ALTER TABLE "public"."Vehicle" DROP CONSTRAINT "Vehicle_terminalID_fkey";

-- DropForeignKey
ALTER TABLE "public"."Vehicle" DROP CONSTRAINT "Vehicle_typeID_fkey";

-- DropForeignKey
ALTER TABLE "public"."VehicleAssignment" DROP CONSTRAINT "VehicleAssignment_companyID_fkey";

-- DropForeignKey
ALTER TABLE "public"."VehicleAssignment" DROP CONSTRAINT "VehicleAssignment_driverID_fkey";

-- DropForeignKey
ALTER TABLE "public"."VehicleAssignment" DROP CONSTRAINT "VehicleAssignment_vehicleID_fkey";

-- DropForeignKey
ALTER TABLE "public"."VehicleType" DROP CONSTRAINT "VehicleType_companyID_fkey";

-- DropIndex
DROP INDEX "public"."Driver_employeeID_key";

-- DropIndex
DROP INDEX "public"."Driver_userID_key";

-- AlterTable
ALTER TABLE "public"."Driver" DROP COLUMN "companyID",
DROP COLUMN "employeeID",
DROP COLUMN "terminalID",
DROP COLUMN "userID",
ADD COLUMN     "companyId" INTEGER NOT NULL,
ADD COLUMN     "employeeId" TEXT NOT NULL,
ADD COLUMN     "terminalId" INTEGER,
ADD COLUMN     "userId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "public"."DriverDocument" DROP COLUMN "companyID",
DROP COLUMN "driverID",
ADD COLUMN     "companyId" INTEGER NOT NULL,
ADD COLUMN     "driverId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "public"."Terminal" DROP COLUMN "companyID",
DROP COLUMN "managerID",
ADD COLUMN     "companyId" INTEGER NOT NULL,
ADD COLUMN     "managerId" INTEGER;

-- AlterTable
ALTER TABLE "public"."Vehicle" DROP COLUMN "companyID",
DROP COLUMN "terminalID",
DROP COLUMN "typeID",
ADD COLUMN     "companyId" INTEGER NOT NULL,
ADD COLUMN     "terminalId" INTEGER NOT NULL,
ADD COLUMN     "typeId" INTEGER;

-- AlterTable
ALTER TABLE "public"."VehicleAssignment" DROP COLUMN "companyID",
DROP COLUMN "driverID",
DROP COLUMN "vehicleID",
ADD COLUMN     "companyId" INTEGER NOT NULL,
ADD COLUMN     "driverId" INTEGER NOT NULL,
ADD COLUMN     "vehicleId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "public"."VehicleType" DROP COLUMN "companyID",
ADD COLUMN     "companyId" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Driver_userId_key" ON "public"."Driver"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Driver_employeeId_key" ON "public"."Driver"("employeeId");

-- AddForeignKey
ALTER TABLE "public"."Terminal" ADD CONSTRAINT "Terminal_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "public"."Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Terminal" ADD CONSTRAINT "Terminal_managerId_fkey" FOREIGN KEY ("managerId") REFERENCES "public"."User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Vehicle" ADD CONSTRAINT "Vehicle_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "public"."Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Vehicle" ADD CONSTRAINT "Vehicle_terminalId_fkey" FOREIGN KEY ("terminalId") REFERENCES "public"."Terminal"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Vehicle" ADD CONSTRAINT "Vehicle_typeId_fkey" FOREIGN KEY ("typeId") REFERENCES "public"."VehicleType"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."DriverDocument" ADD CONSTRAINT "DriverDocument_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "public"."Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."DriverDocument" ADD CONSTRAINT "DriverDocument_driverId_fkey" FOREIGN KEY ("driverId") REFERENCES "public"."Driver"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Driver" ADD CONSTRAINT "Driver_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "public"."Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Driver" ADD CONSTRAINT "Driver_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Driver" ADD CONSTRAINT "Driver_terminalId_fkey" FOREIGN KEY ("terminalId") REFERENCES "public"."Terminal"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."VehicleAssignment" ADD CONSTRAINT "VehicleAssignment_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "public"."Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."VehicleAssignment" ADD CONSTRAINT "VehicleAssignment_vehicleId_fkey" FOREIGN KEY ("vehicleId") REFERENCES "public"."Vehicle"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."VehicleAssignment" ADD CONSTRAINT "VehicleAssignment_driverId_fkey" FOREIGN KEY ("driverId") REFERENCES "public"."Driver"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."VehicleType" ADD CONSTRAINT "VehicleType_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "public"."Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
