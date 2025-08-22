import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { Driver, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class DriverService {
  async createDriver(data: Omit<Driver, 'createdAt' | 'id' | 'updatedAt'>) {
    return await prisma.driver.create({
      data,
      select: {
        createdAt: true,
        id: true,
        licenseNumber: true,
        updatedAt: true,
        user: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }

  async deleteDriver(id: number, companyID: number) {
    return await prisma.driver.delete({
      select: {
        id: true,
        user: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
      },
      where: { companyID, id },
    });
  }

  async getDriverById(id: number, companyID: number) {
    const driver = await prisma.driver.findFirst({
      select: {
        createdAt: true,
        id: true,
        licenseNumber: true,
        updatedAt: true,
        user: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
      },
      where: { companyID, id },
    });

    if (!driver) {
      throw new AppError(
        ErrorCode.NOT_FOUND,
        true,
        'Driver not found',
        undefined,
        404,
      );
    }

    return driver;
  }

  async listDrivers(companyID: number) {
    return await prisma.driver.findMany({
      select: {
        createdAt: true,
        id: true,
        licenseNumber: true,
        updatedAt: true,
        user: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
      },
      where: { companyID },
    });
  }

  async updateDriver(id: number, companyID: number, data: Partial<Driver>) {
    return await prisma.driver.update({
      data,
      select: {
        createdAt: true,
        id: true,
        licenseNumber: true,
        updatedAt: true,
        user: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
      },
      where: { companyID, id },
    });
  }
}
