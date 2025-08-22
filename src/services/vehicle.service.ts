import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { PrismaClient, Vehicle } from '@prisma/client';

const prisma = new PrismaClient();

export class VehicleService {
  async createVehicle(data: Omit<Vehicle, 'createdAt' | 'id' | 'updatedAt'>) {
    return await prisma.vehicle.create({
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
    return await prisma.vehicle.delete({
      select: {
        id: true,
        licensePlate: true,
        vin: true,
      },
      where: { companyID, id },
    });
  }

  async getVehicleById(id: number, companyID: number) {
    const vehicle = await prisma.vehicle.findFirst({
      select: {
        company: {
          select: {
            id: true,
            name: true,
          },
        },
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

    if (!vehicle) {
      throw new AppError(
        ErrorCode.NOT_FOUND,
        true,
        'Vehicle not found',
        undefined,
        404,
      );
    }

    return vehicle;
  }

  async listVehicles() {
    return await prisma.vehicle.findMany({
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
    return await prisma.vehicle.update({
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
