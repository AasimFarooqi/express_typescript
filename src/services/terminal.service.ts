import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { PrismaClient, Terminal } from '@prisma/client';

const prisma = new PrismaClient();

export class TerminalService {
  async createTerminal(data: Omit<Terminal, 'createdAt' | 'id' | 'updatedAt'>) {
    return await prisma.terminal.create({
      data,
      select: {
        address: true,
        city: true,
        companyID: true,
        createdAt: true,
        id: true,
        isActive: true,
        managerID: true,
        name: true,
        postalCode: true,
        province: true,
        updatedAt: true,
      },
    });
  }

  async deleteTerminal(id: number, companyID: number) {
    return await prisma.terminal.delete({
      select: {
        address: true,
        id: true,
        name: true,
      },
      where: { companyID, id },
    });
  }

  async getTerminalById(id: number, companyID: number) {
    const terminal = await prisma.terminal.findFirst({
      select: {
        address: true,
        city: true,
        company: {
          select: {
            id: true,
            name: true,
          },
        },
        companyID: true,
        createdAt: true,
        id: true,
        isActive: true,
        managerID: true,
        name: true,
        postalCode: true,
        province: true,
        updatedAt: true,
      },
      where: { companyID, id },
    });

    if (!terminal) {
      throw new AppError(
        ErrorCode.NOT_FOUND,
        true,
        'Terminal not found',
        undefined,
        404,
      );
    }

    return terminal;
  }

  async listTerminals() {
    return await prisma.terminal.findMany({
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

  async updateTerminal(id: number, companyID: number, data: Partial<Terminal>) {
    return await prisma.terminal.update({
      data,
      select: {
        address: true,
        city: true,
        companyID: true,
        createdAt: true,
        id: true,
        isActive: true,
        managerID: true,
        name: true,
        postalCode: true,
        province: true,
        updatedAt: true,
      },
      where: { companyID, id },
    });
  }
}
