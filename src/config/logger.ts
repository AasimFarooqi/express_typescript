import type { Logger } from 'pino';

import path from 'path';
import pino from 'pino';
import 'dotenv/config';

const logger: Logger = pino(
  {
    formatters: {
      bindings: (bindings) => {
        return {
          host: bindings.hostname as string,
          pid: bindings.pid as number,
        };
      },
      level: (label) => {
        return { level: label.toUpperCase() };
      },
    },
    level: process.env.PINO_LOG_LEVEL ?? 'info',
    timestamp: pino.stdTimeFunctions.isoTime,
    transport:
      process.env.NODE_ENV === 'development'
        ? {
            options: {
              colorize: true,
            },
            target: 'pino-pretty',
          }
        : undefined,
  },
  process.env.NODE_ENV !== 'development'
    ? pino.destination({
        dest: path.join(process.cwd(), 'logs', 'app.log'),
        mkdir: true,
        sync: false,
      })
    : undefined,
);

export default logger;
