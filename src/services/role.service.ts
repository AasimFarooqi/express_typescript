import { prisma } from '#config/database.js';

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
