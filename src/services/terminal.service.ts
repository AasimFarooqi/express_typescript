import type { Terminal } from '@prisma/client';

import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class TerminalService {
  async createTerminal(data: Omit<Terminal, 'createdAt' | 'id' | 'updatedAt'>) {
    return await prisma.terminal.create({
      data,
      select: {
        address: true,
        city: true,
        companyId: true,
        createdAt: true,
        id: true,
        isActive: true,
        managerId: true,
        name: true,
        postalCode: true,
        province: true,
        updatedAt: true,
      },
    });
  }

  async deleteTerminal(id: number, companyId: number) {
    return await prisma.terminal.delete({
      select: {
        address: true,
        id: true,
        name: true,
      },
      where: { companyId, id },
    });
  }

  async getTerminalById(id: number, companyId: number) {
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
        companyId: true,
        createdAt: true,
        id: true,
        isActive: true,
        managerId: true,
        name: true,
        postalCode: true,
        province: true,
        updatedAt: true,
      },
      where: { companyId, id },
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
        companyId: true,
        id: true,
        isActive: true,
        name: true,
        postalCode: true,
        province: true,
      },
    });
  }

  async updateTerminal(id: number, companyId: number, data: Partial<Terminal>) {
    return await prisma.terminal.update({
      data,
      select: {
        address: true,
        city: true,
        companyId: true,
        createdAt: true,
        id: true,
        isActive: true,
        managerId: true,
        name: true,
        postalCode: true,
        province: true,
        updatedAt: true,
      },
      where: { companyId, id },
    });
  }
}
