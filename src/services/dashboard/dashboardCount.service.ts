import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

class DashboardCountService {
  async driverCount(companyId: number) {
    const drivers = await prisma.user.findMany({
      select: { isActive: true },
      where: {
        companyId,
        roleId: 4,
      },
    });

    if (!drivers.length) {
      return {};
    }

    const totalDriverCount = drivers.length;
    const active = drivers.filter((driver) => driver.isActive).length;
    const inactive = totalDriverCount - active;

    return {
      active,
      inactive,
      totalDriverCount,
    };
  }

  async managerCount(companyId: number) {
    const managers = await prisma.user.findMany({
      select: { isActive: true },
      where: {
        companyId,
        roleId: 3,
      },
    });

    if (!managers.length) {
      return {};
    }

    const totalManagerCount = managers.length;
    const active = managers.filter((manager) => manager.isActive).length;
    const inactive = totalManagerCount - active;

    return {
      active,
      inactive,
      totalManagerCount,
    };
  }

  async terminalCount(companyId: number) {
    const terminals = await prisma.terminal.findMany({
      select: { isActive: true },
      where: { companyId },
    });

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

  async vehicleCount(companyId: number) {
    const vehicles = await prisma.vehicle.findMany({
      select: { isActive: true },
      where: { companyId },
    });

    if (!vehicles.length) {
      return {};
    }

    const totalVehicleCount = vehicles.length;
    const active = vehicles.filter((vehicle) => vehicle.isActive).length;
    const inactive = totalVehicleCount - active;

    return {
      active,
      inactive,
      totalVehicleCount,
    };
  }
}

export default new DashboardCountService();
