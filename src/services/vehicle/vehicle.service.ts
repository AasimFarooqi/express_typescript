import type { Vehicle } from '@prisma/client';

import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { PrismaClient } from '@prisma/client';
import { Request } from 'express';

const prisma = new PrismaClient();

export class VehicleService {
  async createVehicle(data: Omit<Vehicle, 'createdAt' | 'id' | 'updatedAt'>) {
    return await prisma.vehicle.create({
      data,
    });
  }

  async deleteVehicle(id: number, companyId: number) {
    return await prisma.vehicle.delete({
      select: {
        id: true,
        licensePlate: true,
        vin: true,
      },
      where: { companyId, id },
    });
  }

  async getImageUrlById(
    id: number,
    companyId: number,
  ): Promise<[string, null | number]> {
    const vehicle = await prisma.vehicle.findFirst({
      select: { image: true, terminalId: true },
      where: { companyId, id },
    });

    if (!vehicle?.image) {
      throw new AppError(
        ErrorCode.NOT_FOUND,
        true,
        'Vehicle and its image not found',
        undefined,
        404,
      );
    }

    return [vehicle.image, vehicle.terminalId];
  }

  async getVehicleById(id: number, companyId: number) {
    const vehicle = await prisma.vehicle.findFirst({
      include: {
        company: true,
      },
      where: { companyId, id },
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

  async listVehicles(req: Request) {
    return await prisma.vehicle.findMany({
      where:
        req.user.roleId === 3
          ? {
              companyId: req.user.companyId,
              terminalId: req.user.terminalId,
            }
          : { companyId: req.user.companyId },
    });
  }

  async updateVehicle(id: number, companyId: number, data: Partial<Vehicle>) {
    return await prisma.vehicle.update({
      data,
      select: {
        companyId: true,
        createdAt: true,
        currentOdometer: true,
        currentStatus: true,
        cvseInspectionExpiry: true,
        fuelType: true,
        id: true,
        image: true,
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
        terminalId: true,
        typeId: true,
        updatedAt: true,
        vin: true,
        year: true,
      },
      where: { companyId, id },
    });
  }
}
