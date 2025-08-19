import { PrismaClient, Vehicle } from '@prisma/client';

const prisma = new PrismaClient();

export class VehicleService {
  async createVehicle(data: Omit<Vehicle, 'id'>): Promise<Vehicle> {
    return prisma.vehicle.create({ data });
  }

  async getVehicleById(id: number): Promise<Vehicle | null> {
    return prisma.vehicle.findUnique({ where: { id } });
  }

  async getAllVehicles(): Promise<Vehicle[]> {
    return prisma.vehicle.findMany();
  }

  async updateVehicle(
    id: number,
    data: Partial<Omit<Vehicle, 'id'>>,
  ): Promise<Vehicle> {
    return prisma.vehicle.update({ where: { id }, data });
  }

  async deleteVehicle(id: number): Promise<Vehicle> {
    return prisma.vehicle.delete({ where: { id } });
  }
}

export default new VehicleService();
