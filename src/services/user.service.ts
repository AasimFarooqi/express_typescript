import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { PrismaClient, User } from '@prisma/client';

const prisma = new PrismaClient();

export class UserService {
  async createUser(data: Omit<User, 'createdAt' | 'id' | 'updatedAt'>) {
    return await prisma.user.create({
      data,
      select: {
        companyID: true,
        createdAt: true,
        email: true,
        firstName: true,
        id: true,
        lastName: true,
        roleID: true,
        updatedAt: true,
      },
    });
  }

  async deleteUser(id: number, companyID: number) {
    return await prisma.user.delete({
      select: {
        email: true,
        firstName: true,
        id: true,
        lastName: true,
      },
      where: { companyID, id },
    });
  }

  async getUserById(id: number, companyID: number, roleID: number) {
    const user = await prisma.user.findFirst({
      select: {
        company: {
          select: {
            id: true,
            name: true,
          },
        },
        companyID: true,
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
        roleID: true,
        tokenVersion: true,
        updatedAt: true,
      },
      where: { companyID, id, roleID },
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

  async listUsers(companyID: number, roleID: number) {
    return await prisma.user.findMany({
      select: {
        companyID: true,
        createdAt: true,
        email: true,
        firstName: true,
        id: true,
        lastName: true,
        roleID: true,
        updatedAt: true,
      },
      where: { companyID, roleID },
    });
  }

  async updateUser(id: number, companyID: number, data: Partial<User>) {
    return await prisma.user.update({
      data,
      select: {
        companyID: true,
        createdAt: true,
        email: true,
        firstName: true,
        id: true,
        lastName: true,
        roleID: true,
        updatedAt: true,
      },
      where: { companyID, id },
    });
  }
}
