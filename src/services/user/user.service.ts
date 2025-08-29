import type { User } from '@prisma/client';

import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { Prisma, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class UserService {
  async createUser(
    data: Omit<User, 'createdAt' | 'id' | 'tokenVersion' | 'updatedAt'>,
    tx: Prisma.TransactionClient | PrismaClient = prisma,
  ) {
    return await tx.user.create({
      data,
      select: {
        companyId: true,
        createdAt: true,
        email: true,
        firstName: true,
        id: true,
        lastName: true,
        roleId: true,
        updatedAt: true,
      },
    });
  }

  async deleteUser(
    id: number,
    companyId: number,
    tx: Prisma.TransactionClient | PrismaClient = prisma,
  ) {
    return await tx.user.delete({
      select: {
        email: true,
        firstName: true,
        id: true,
        lastName: true,
      },
      where: { companyId, id },
    });
  }

  async getImageUrlById(
    id: number,
    companyId: number,
    tx: Prisma.TransactionClient | PrismaClient = prisma,
  ): Promise<[string, null | number]> {
    const user = await tx.user.findFirst({
      select: { image: true, terminalId: true },
      where: { companyId, id },
    });

    if (!user?.image) {
      throw new AppError(
        ErrorCode.NOT_FOUND,
        true,
        'User and its image not found',
        undefined,
        404,
      );
    }

    return [user.image, user.terminalId];
  }

  async getUserById(
    id: number,
    companyId: number,
    tx: Prisma.TransactionClient | PrismaClient = prisma,
  ) {
    const user = await tx.user.findFirst({
      include: {
        company: true,
        role: true,
      },
      where: { companyId, id },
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

    return user;
  }

  async listUsers(companyId: number, roleId: number) {
    return await prisma.user.findMany({
      where: { companyId, roleId },
    });
  }

  async updateUser(
    id: number,
    companyId: number,
    data: Partial<User>,
    tx: Prisma.TransactionClient | PrismaClient = prisma,
  ) {
    return await tx.user.update({
      data,
      select: {
        companyId: true,
        createdAt: true,
        email: true,
        firstName: true,
        id: true,
        lastName: true,
        roleId: true,
        updatedAt: true,
      },
      where: { companyId, id },
    });
  }
}
