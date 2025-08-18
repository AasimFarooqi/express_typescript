import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class UserService {
  async getUserById(id: number) {
    const user = await prisma.user.findUnique({
      select: {
        createdAt: true,
        email: true,
        firstName: true,
        id: true,
        lastName: true,
        roleID: true,
        tokenVersion: true,
        updatedAt: true,
      },
      where: { id },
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

  async updateUser(
    id: number,
    data: Partial<{
      tokenVersion: number;
    }>,
  ) {
    return prisma.user.update({
      data,
      select: {
        createdAt: true,
        email: true,
        firstName: true,
        id: true,
        lastName: true,
        roleID: true,
        updatedAt: true,
      },
      where: { id },
    });
  }
}
