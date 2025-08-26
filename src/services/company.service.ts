import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class CompanyService {
  async getCompanyById(id: number) {
    const company = await prisma.company.findUnique({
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
