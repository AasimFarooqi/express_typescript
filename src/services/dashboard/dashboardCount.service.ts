import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

class DashboardCountService {
  async terminalCount() {
    const terminals = await prisma.terminal.findMany();

    if (!terminals.length) {
      return {};
    }

    const totalTerminalCount = terminals.length;
    const active = terminals.filter((terminal) => terminal.isActive).length;
    const inactive = totalTerminalCount - active;

    return {
      active,
      inactive,
      totalTerminalCount,
    };
  }
}

export default new DashboardCountService();
