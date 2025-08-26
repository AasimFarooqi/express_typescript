import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { Driver, Prisma, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class DriverService {
  async createDriver(
    data: Omit<Driver, 'createdAt' | 'id' | 'updatedAt'>,
    tx: Prisma.TransactionClient | PrismaClient = prisma,
  ) {
    return await tx.driver.create({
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

  async deleteDriver(id: number, companyId: number) {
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
      where: { companyId, id },
    });
  }

  async getDriverById(id: number, companyId: number) {
    const driver = await prisma.driver.findFirst({
      select: {
        createdAt: true,
        id: true,
        licenseNumber: true,
        updatedAt: true,
        user: {
          select: {
            firstName: true,
            id: true,
            lastName: true,
          },
        },
      },
      where: { companyId, id },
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

  async listDrivers(companyId: number) {
    return await prisma.driver.findMany({
      select: {
        createdAt: true,
        id: true,
        licenseNumber: true,
        updatedAt: true,
        user: {
          select: {
            firstName: true,
            id: true,
            lastName: true,
          },
        },
      },
      where: { companyId },
    });
  }

  async updateDriver(id: number, companyId: number, data: Partial<Driver>) {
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
      where: { companyId, id },
    });
  }
}
