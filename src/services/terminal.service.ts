import { PrismaClient, Terminal } from '@prisma/client';

const prisma = new PrismaClient();

export class TerminalService {
  async createTerminal(data: Omit<Terminal, 'createdAt' | 'id' | 'updatedAt'>) {
    return prisma.terminal.create({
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
    return prisma.terminal.delete({
      select: {
        address: true,
        id: true,
        name: true,
      },
      where: { companyID, id },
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

  async updateTerminal(id: number, companyID: number, data: Partial<Terminal>) {
    return prisma.terminal.update({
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
