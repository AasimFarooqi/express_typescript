-- CreateEnum
CREATE TYPE "public"."DriverStatus" AS ENUM ('AVAILABLE', 'ON_DUTY', 'ON_ROUTE', 'ON_BREAK', 'OFF_DUTY', 'UNAVAILABLE');

-- CreateTable
CREATE TABLE "public"."DriverDocument" (
    "id" SERIAL NOT NULL,
    "companyID" INTEGER NOT NULL,
    "driverID" INTEGER NOT NULL,
    "documentType" TEXT,
    "filePath" TEXT NOT NULL,
    "issueDate" TIMESTAMP(3),
    "expiryDate" TIMESTAMP(3),
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "verifiedBy" INTEGER,
    "verifiedAt" TIMESTAMP(3),
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DriverDocument_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Driver" (
    "id" SERIAL NOT NULL,
    "companyID" INTEGER NOT NULL,
    "userID" INTEGER NOT NULL,
    "employeeID" TEXT NOT NULL,
    "terminalID" INTEGER,
    "licenseNumber" TEXT NOT NULL,
    "licenseClass" TEXT NOT NULL,
    "licenseExpiry" TIMESTAMP(3) NOT NULL,
    "sinNumber" TEXT NOT NULL,
    "sinExpiry" TIMESTAMP(3),
    "abstractFilePath" TEXT,
    "currentStatus" "public"."DriverStatus" NOT NULL DEFAULT 'AVAILABLE',
    "currentVehicleID" INTEGER,
    "hireDate" TIMESTAMP(3) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Driver_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."VehicleAssignment" (
    "id" SERIAL NOT NULL,
    "companyID" INTEGER NOT NULL,
    "vehicleID" INTEGER NOT NULL,
    "driverID" INTEGER NOT NULL,
    "assignedBy" INTEGER NOT NULL,
    "assignmentDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "unassignmentDate" TIMESTAMP(3),
    "unassignedBy" INTEGER,
    "isPrimary" BOOLEAN NOT NULL DEFAULT true,
    "notes" TEXT,

    CONSTRAINT "VehicleAssignment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Driver_userID_key" ON "public"."Driver"("userID");

-- CreateIndex
CREATE UNIQUE INDEX "Driver_employeeID_key" ON "public"."Driver"("employeeID");

-- AddForeignKey
ALTER TABLE "public"."DriverDocument" ADD CONSTRAINT "DriverDocument_companyID_fkey" FOREIGN KEY ("companyID") REFERENCES "public"."Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."DriverDocument" ADD CONSTRAINT "DriverDocument_driverID_fkey" FOREIGN KEY ("driverID") REFERENCES "public"."Driver"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."DriverDocument" ADD CONSTRAINT "DriverDocument_verifiedBy_fkey" FOREIGN KEY ("verifiedBy") REFERENCES "public"."User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Driver" ADD CONSTRAINT "Driver_companyID_fkey" FOREIGN KEY ("companyID") REFERENCES "public"."Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Driver" ADD CONSTRAINT "Driver_userID_fkey" FOREIGN KEY ("userID") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Driver" ADD CONSTRAINT "Driver_terminalID_fkey" FOREIGN KEY ("terminalID") REFERENCES "public"."Terminal"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Driver" ADD CONSTRAINT "Driver_currentVehicleID_fkey" FOREIGN KEY ("currentVehicleID") REFERENCES "public"."Vehicle"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."VehicleAssignment" ADD CONSTRAINT "VehicleAssignment_companyID_fkey" FOREIGN KEY ("companyID") REFERENCES "public"."Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."VehicleAssignment" ADD CONSTRAINT "VehicleAssignment_vehicleID_fkey" FOREIGN KEY ("vehicleID") REFERENCES "public"."Vehicle"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."VehicleAssignment" ADD CONSTRAINT "VehicleAssignment_driverID_fkey" FOREIGN KEY ("driverID") REFERENCES "public"."Driver"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."VehicleAssignment" ADD CONSTRAINT "VehicleAssignment_assignedBy_fkey" FOREIGN KEY ("assignedBy") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."VehicleAssignment" ADD CONSTRAINT "VehicleAssignment_unassignedBy_fkey" FOREIGN KEY ("unassignedBy") REFERENCES "public"."User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
