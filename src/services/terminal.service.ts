// import { AppError } from '#utils/appError.js';
// import { ErrorCode } from '#utils/errorCodes.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class TerminalService {
  async createTerminal(data: {
    address: string;
    city: string;
    companyID: number;
    name: string;
    postalCode: string;
    province: string;
  }) {
    return prisma.terminal.create({
      data,
      select: {
        address: true,
        city: true,
        companyID: true,
        id: true,
        name: true,
      },
    });
  }

  async listTerminals() {
    return prisma.terminal.findMany({
      select: {
        address: true,
        city: true,
        companyID: true,
        id: true,
        isActive: true,
        name: true,
        postalCode: true,
        province: true,
      },
    });
  }
}
