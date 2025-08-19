import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
const prisma = new PrismaClient();

async function main() {
  // Only seed if the table is empty
  const userCount = await prisma.user.count();
  const roleCount = await prisma.role.count();
  const companyCount = await prisma.company.count();

  if (userCount === 0 && roleCount === 0 && companyCount === 0) {
    // Create development test user and roles and company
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
          name: 'Site Admin',
        },
      }),
      prisma.role.create({
        data: {
          id: 3,
          name: 'Driver',
        },
      }),
      prisma.role.create({
        data: {
          id: 4,
          name: 'Client Admin',
        },
      }),
      prisma.role.create({
        data: {
          id: 5,
          name: 'Client User',
        },
      }),
    ]);

    const hashedPassword = await bcrypt.hash('Password123!', 12);
    const user = prisma.user.create({
      data: {
        companyID: company.id,
        email: 'superuser@superuser.com',
        firstName: 'Super',
        lastName: 'User',
        passwordHash: hashedPassword,
        roleID: 1,
      },
    });

    console.log('Development seed completed:', [user, roles]);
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
