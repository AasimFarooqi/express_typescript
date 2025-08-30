import type { Logger } from 'pino';

import pino from 'pino';
import 'dotenv/config';

const isDev = process.env.NODE_ENV !== 'production';

const logger: Logger = pino({
  formatters: {
    bindings: (bindings) => ({
      host: bindings.hostname as string,
      pid: bindings.pid as number,
    }),
    level: (label) => ({ level: label.toUpperCase() }),
  },
  level: 'info',
  timestamp: pino.stdTimeFunctions.isoTime,
  ...(isDev && {
    transport: {
      options: { colorize: true },
      target: 'pino-pretty',
    },
  }),
});

export default logger;
