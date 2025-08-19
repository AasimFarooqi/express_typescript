-- CreateEnum
CREATE TYPE "public"."VehicleStatus" AS ENUM ('Available', 'InUse', 'InMaintenance', 'OutOfService');

-- AlterTable
ALTER TABLE "public"."Company" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateTable
CREATE TABLE "public"."VehicleType" (
    "id" SERIAL NOT NULL,
    "companyID" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "capacityKg" DOUBLE PRECISION,
    "capacityVolume" DOUBLE PRECISION,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VehicleType_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Vehicle" (
    "id" SERIAL NOT NULL,
    "companyID" INTEGER NOT NULL,
    "terminalID" INTEGER NOT NULL,
    "typeID" INTEGER,
    "make" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "licensePlate" TEXT NOT NULL,
    "vin" TEXT NOT NULL,
    "currentStatus" "public"."VehicleStatus" NOT NULL DEFAULT 'Available',
    "currentOdometer" DOUBLE PRECISION NOT NULL DEFAULT 0.00,
    "fuelType" TEXT NOT NULL,
    "insurancePolicyNumber" TEXT,
    "insuranceExpiry" TIMESTAMP(3),
    "cvseInspectionExpiry" TIMESTAMP(3),
    "registrationExpiry" TIMESTAMP(3),
    "purchaseDate" TIMESTAMP(3),
    "purchasePrice" DOUBLE PRECISION,
    "notes" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Vehicle_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Vehicle_licensePlate_key" ON "public"."Vehicle"("licensePlate");

-- CreateIndex
CREATE UNIQUE INDEX "Vehicle_vin_key" ON "public"."Vehicle"("vin");

-- AddForeignKey
ALTER TABLE "public"."VehicleType" ADD CONSTRAINT "VehicleType_companyID_fkey" FOREIGN KEY ("companyID") REFERENCES "public"."Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Vehicle" ADD CONSTRAINT "Vehicle_companyID_fkey" FOREIGN KEY ("companyID") REFERENCES "public"."Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Vehicle" ADD CONSTRAINT "Vehicle_terminalID_fkey" FOREIGN KEY ("terminalID") REFERENCES "public"."Terminal"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Vehicle" ADD CONSTRAINT "Vehicle_typeID_fkey" FOREIGN KEY ("typeID") REFERENCES "public"."VehicleType"("id") ON DELETE SET NULL ON UPDATE CASCADE;
