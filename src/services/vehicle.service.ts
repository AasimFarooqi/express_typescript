import { PrismaClient, Vehicle } from '@prisma/client';

const prisma = new PrismaClient();

export class VehicleService {
  async createVehicle(data: Omit<Vehicle, 'createdAt' | 'id' | 'updatedAt'>) {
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

  async updateVehicle(id: number, companyID: number, data: Partial<Vehicle>) {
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
