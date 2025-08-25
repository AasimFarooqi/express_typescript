-- DropForeignKey
ALTER TABLE "public"."Vehicle" DROP CONSTRAINT "Vehicle_terminalId_fkey";

-- AlterTable
ALTER TABLE "public"."DriverDocument" ADD COLUMN     "terminalId" INTEGER;

-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "terminalId" INTEGER;

-- AlterTable
ALTER TABLE "public"."Vehicle" ALTER COLUMN "terminalId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "public"."VehicleAssignment" ADD COLUMN     "terminalId" INTEGER;

-- AlterTable
ALTER TABLE "public"."VehicleType" ADD COLUMN     "terminalId" INTEGER;

-- AddForeignKey
ALTER TABLE "public"."Vehicle" ADD CONSTRAINT "Vehicle_terminalId_fkey" FOREIGN KEY ("terminalId") REFERENCES "public"."Terminal"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."DriverDocument" ADD CONSTRAINT "DriverDocument_terminalId_fkey" FOREIGN KEY ("terminalId") REFERENCES "public"."Terminal"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."User" ADD CONSTRAINT "User_terminalId_fkey" FOREIGN KEY ("terminalId") REFERENCES "public"."Terminal"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."VehicleAssignment" ADD CONSTRAINT "VehicleAssignment_terminalId_fkey" FOREIGN KEY ("terminalId") REFERENCES "public"."Terminal"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."VehicleType" ADD CONSTRAINT "VehicleType_terminalId_fkey" FOREIGN KEY ("terminalId") REFERENCES "public"."Terminal"("id") ON DELETE SET NULL ON UPDATE CASCADE;
