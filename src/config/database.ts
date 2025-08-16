import { Prisma, PrismaClient } from '@prisma/client';

const logLevels: Prisma.LogLevel[] =
  process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : [];

const prisma = new PrismaClient({
  log: logLevels,
});

export default prisma;
