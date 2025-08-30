import type { Logger } from 'pino';

import pino from 'pino';
import 'dotenv/config';

const logger: Logger = pino({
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
  transport: {
    options: {
      colorize: true,
    },
    target: 'pino-pretty',
  },
});

export default logger;
