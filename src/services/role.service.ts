/* eslint-disable @typescript-eslint/no-unused-vars */
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class RoleService {
  async listRoles() {
    return await prisma.role.findMany({
      select: {
        createdAt: true,
        id: true,
        name: true,
        updatedAt: true,
      },
    });
  }
}
