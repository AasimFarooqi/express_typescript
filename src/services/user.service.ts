import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { Prisma, PrismaClient, User } from '@prisma/client';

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

  async deleteUser(id: number, companyId: number) {
    return await prisma.user.delete({
      select: {
        email: true,
        firstName: true,
        id: true,
        lastName: true,
      },
      where: { companyId, id },
    });
  }

  async getUserById(id: number, companyId: number, roleId: number) {
    const user = await prisma.user.findFirst({
      select: {
        company: {
          select: {
            id: true,
            name: true,
          },
        },
        companyId: true,
        createdAt: true,
        email: true,
        firstName: true,
        id: true,
        lastName: true,
        role: {
          select: {
            id: true,
            name: true,
          },
        },
        roleId: true,
        tokenVersion: true,
        updatedAt: true,
      },
      where: { companyId, id, roleId },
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
      where: { companyId, roleId },
    });
  }

  async updateUser(id: number, companyId: number, data: Partial<User>) {
    return await prisma.user.update({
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
