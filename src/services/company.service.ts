import { prisma } from '#config/database.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { Prisma, PrismaClient } from '@prisma/client';

export class CompanyService {
  async getCompanyById(
    id: number,
    tx: Prisma.TransactionClient | PrismaClient = prisma,
  ) {
    const company = await tx.company.findUnique({
      select: {
        createdAt: true,
        id: true,
        name: true,
        prefix: true,
        updatedAt: true,
      },
      where: { id },
    });

    if (!company) {
      throw new AppError(
        ErrorCode.NOT_FOUND,
        true,
        'Company not found',
        undefined,
        404,
      );
    }

    return company;
  }
}
