import path from 'node:path';
import { defineConfig } from 'prisma/config';
import 'dotenv/config';

export default defineConfig({
  migrations: {
    path: path.join('prisma', 'migrations'),
    seed:
      process.env.NODE_ENV === 'production'
        ? 'tsx scripts/prod.seed.ts'
        : 'tsx scripts/dev.seed.ts',
  },
  schema: path.join('prisma'),
  typedSql: {
    path: path.join('prisma', 'queries'),
  },
  views: {
    path: path.join('prisma', 'views'),
  },
});
