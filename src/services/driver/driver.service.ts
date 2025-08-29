import type { Driver } from '@prisma/client';

import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { Prisma, PrismaClient } from '@prisma/client';
import { Request } from 'express';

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

  async deleteDriver(
    id: number,
    companyId: number,
    tx: Prisma.TransactionClient | PrismaClient = prisma,
  ) {
    return await tx.driver.delete({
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

  async getDriverById(
    id: number,
    companyId: number,
    tx: Prisma.TransactionClient | PrismaClient = prisma,
  ) {
    const driver = await tx.driver.findFirst({
      include: {
        user: true,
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

  async getImageUrlById(
    id: number,
    companyId: number,
    tx: Prisma.TransactionClient | PrismaClient = prisma,
  ): Promise<[null | string, number, null | number]> {
    const driver = await tx.driver.findFirst({
      select: { userId: true },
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

    console.log(driver.userId);
    const user = await tx.user.findFirst({
      select: { id: true, image: true, terminalId: true },
      where: { companyId, id: driver.userId },
    });

    if (!user) {
      throw new AppError(
        ErrorCode.NOT_FOUND,
        true,
        'User not found',
        undefined,
        404,
      );
    }

    return [user.image, user.id, user.terminalId];
  }

  async listDrivers(req: Request) {
    return await prisma.driver.findMany({
      include: {
        user: true,
      },
      where:
        req.user.roleId === 3
          ? {
              companyId: req.user.companyId,
              terminalId: req.user.terminalId,
            }
          : { companyId: req.user.companyId },
    });
  }

  async updateDriver(
    id: number,
    companyId: number,
    data: Partial<Driver>,
    tx: Prisma.TransactionClient | PrismaClient = prisma,
  ) {
    return await tx.driver.update({
      data,
      include: {
        user: true,
      },
      where: { companyId, id },
    });
  }
}
