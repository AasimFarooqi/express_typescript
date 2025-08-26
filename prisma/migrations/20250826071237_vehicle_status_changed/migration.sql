/*
  Warnings:

  - The values [InUse,InMaintenance,OutOfService] on the enum `VehicleStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "public"."VehicleStatus_new" AS ENUM ('Available', 'In_Use', 'In_Maintenance', 'Out_Of_Service');
ALTER TABLE "public"."Vehicle" ALTER COLUMN "currentStatus" DROP DEFAULT;
ALTER TABLE "public"."Vehicle" ALTER COLUMN "currentStatus" TYPE "public"."VehicleStatus_new" USING ("currentStatus"::text::"public"."VehicleStatus_new");
ALTER TYPE "public"."VehicleStatus" RENAME TO "VehicleStatus_old";
ALTER TYPE "public"."VehicleStatus_new" RENAME TO "VehicleStatus";
DROP TYPE "public"."VehicleStatus_old";
ALTER TABLE "public"."Vehicle" ALTER COLUMN "currentStatus" SET DEFAULT 'Available';
COMMIT;
