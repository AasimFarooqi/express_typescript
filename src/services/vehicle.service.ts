import { PrismaClient, VehicleStatus } from '@prisma/client';

const prisma = new PrismaClient();

export class VehicleService {
  async createVehicle(data: {
    companyID: number;
    currentOdometer?: number;
    currentStatus?: VehicleStatus;
    cvseInspectionExpiry?: Date;
    fuelType: string;
    insuranceExpiry?: Date;
    insurancePolicyNumber?: string;
    licensePlate: string;
    make: string;
    model: string;
    notes?: string;
    purchaseDate?: Date;
    purchasePrice?: number;
    registrationExpiry?: Date;
    terminalID: number;
    typeID?: number;
    vin: string;
    year: number;
  }) {
    return prisma.vehicle.create({
      data,
      select: {
        companyID: true,
        createdAt: true,
        currentOdometer: true,
        currentStatus: true,
        cvseInspectionExpiry: true,
        fuelType: true,
        id: true,
        insuranceExpiry: true,
        insurancePolicyNumber: true,
        isActive: true,
        licensePlate: true,
        make: true,
        model: true,
        notes: true,
        purchaseDate: true,
        purchasePrice: true,
        registrationExpiry: true,
        terminalID: true,
        typeID: true,
        updatedAt: true,
        vin: true,
        year: true,
      },
    });
  }

  async deleteVehicle(id: number, companyID: number) {
    return prisma.vehicle.delete({
      select: {
        id: true,
        licensePlate: true,
        vin: true,
      },
      where: { companyID, id },
    });
  }

  async listVehicles() {
    return prisma.vehicle.findMany({
      select: {
        companyID: true,
        createdAt: true,
        currentOdometer: true,
        currentStatus: true,
        cvseInspectionExpiry: true,
        fuelType: true,
        id: true,
        insuranceExpiry: true,
        insurancePolicyNumber: true,
        isActive: true,
        licensePlate: true,
        make: true,
        model: true,
        notes: true,
        purchaseDate: true,
        purchasePrice: true,
        registrationExpiry: true,
        terminalID: true,
        typeID: true,
        updatedAt: true,
        vin: true,
        year: true,
      },
    });
  }

  async updateVehicle(
    id: number,
    companyID: number,
    data: Partial<{
      companyID: number;
      currentOdometer?: number;
      currentStatus?: VehicleStatus;
      cvseInspectionExpiry?: Date;
      fuelType: string;
      insuranceExpiry?: Date;
      insurancePolicyNumber?: string;
      isActive?: boolean;
      licensePlate: string;
      make: string;
      model: string;
      notes?: string;
      purchaseDate?: Date;
      purchasePrice?: number;
      registrationExpiry?: Date;
      terminalID: number;
      typeID?: number;
      vin: string;
      year: number;
    }>,
  ) {
    return prisma.vehicle.update({
      data,
      select: {
        companyID: true,
        createdAt: true,
        currentOdometer: true,
        currentStatus: true,
        cvseInspectionExpiry: true,
        fuelType: true,
        id: true,
        insuranceExpiry: true,
        insurancePolicyNumber: true,
        isActive: true,
        licensePlate: true,
        make: true,
        model: true,
        notes: true,
        purchaseDate: true,
        purchasePrice: true,
        registrationExpiry: true,
        terminalID: true,
        typeID: true,
        updatedAt: true,
        vin: true,
        year: true,
      },
      where: { companyID, id },
    });
  }
}
