import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
const prisma = new PrismaClient();

async function main() {
  // Only seed if the table is empty
  const userCount = await prisma.user.count();
  const roleCount = await prisma.role.count();
  const companyCount = await prisma.company.count();

  if (userCount === 0 && roleCount === 0 && companyCount === 0) {
    // Create prod test user and roles and company
    const company = await prisma.company.create({
      data: {
        name: 'Viver Tech',
      },
    });

    const roles = await Promise.all([
      prisma.role.create({
        data: {
          id: 1,
          name: 'Super Admin',
        },
      }),
      prisma.role.create({
        data: {
          id: 2,
          name: 'Admin',
        },
      }),
      prisma.role.create({
        data: {
          id: 3,
          name: 'Manager',
        },
      }),
      prisma.role.create({
        data: {
          id: 4,
          name: 'Driver',
        },
      }),
    ]);

    const hashedPassword = await bcrypt.hash('12345678', 12);
    const users = await Promise.all([
      prisma.user.create({
        data: {
          companyId: company.id,
          email: 'superAdmin@superAdmin.com',
          firstName: 'Super',
          lastName: 'User',
          passwordHash: hashedPassword,
          roleId: 1,
        },
      }),
      prisma.user.create({
        data: {
          companyId: company.id,
          email: 'admin@admin.com',
          firstName: 'Admin',
          lastName: 'User',
          passwordHash: hashedPassword,
          roleId: 2,
        },
      }),
      prisma.user.create({
        data: {
          companyId: company.id,
          email: 'manager@manager.com',
          firstName: 'Manager',
          lastName: 'User',
          passwordHash: hashedPassword,
          roleId: 3,
        },
      }),
      prisma.user.create({
        data: {
          companyId: company.id,
          email: 'driver@driver.com',
          firstName: 'driver',
          lastName: 'User',
          passwordHash: hashedPassword,
          roleId: 4,
        },
      }),
    ]);

    console.log('Development seed completed:', [users, roles]);
  } else {
    console.log('Skipping production seed - data already exists');
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (err: unknown) => {
    console.error(err);
    await prisma.$disconnect();
    process.exit(1);
  });
