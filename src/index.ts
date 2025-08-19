import app from '#app.js';
import { prisma } from '#config/database.js';
import logger from '#config/logger.js';

const server = app.listen(process.env.PORT, () => {
  logger.info(
    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
    `Server running on port ${process.env.PORT} in ${process.env.NODE_ENV} mode`,
  );
});

// handling shutdown
const shutdownGracefully = (exitcode: number) => {
  const shutdownTimeout = setTimeout(() => {
    logger.error(
      'Could not close server gracefully, forcefully shutting down.',
    );
    process.exit(exitcode);
  }, 5000);

  const serverClose = new Promise<void>((resolve, reject) => {
    server.close((err) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });

  serverClose
    .then(async () => {
      try {
        await prisma.$disconnect();
        logger.info('Server and database connections closed');
      } catch (err) {
        logger.error(err, 'Error closing Prisma connection');
      }
      clearTimeout(shutdownTimeout);
      process.exit(0);
    })
    .catch((reason: unknown) => {
      logger.error(reason, 'Error during shutdown');
      clearTimeout(shutdownTimeout);
      process.exit(1);
    });
};

// Handling uncaughtExceptions
process.on('uncaughtException', (error) => {
  logger.error(`Uncaught Exception: ${error.message}`);

  if (process.env.NODE_ENV === 'development') {
    logger.error({ stack: error.stack }, 'Stack trace');
  } else {
    logger.error('Stack trace: Stack trace omitted for security reasons');
  }

  logger.error('Closing server now...');
  shutdownGracefully(1);
});

// Handling unhandledRejection
process.on('unhandledRejection', (reason, promise) => {
  logger.error(promise, 'Unhandled Rejection');
  logger.error(reason, 'Reason');

  if (reason instanceof Error) {
    if (process.env.NODE_ENV === 'development') {
      logger.error({ stack: reason.stack }, 'Stack trace');
    } else {
      logger.error('Stack trace: Stack trace omitted for security reasons');
    }
  }

  logger.error('Closing server now...');
  shutdownGracefully(1);
});

// Sigterm exit
process.on('SIGTERM', () => {
  logger.info('SIGTERM received. Shutting down gracefully');
  shutdownGracefully(0);
});

// Sigint handler
process.on('SIGINT', () => {
  logger.info('SIGINT received. Shutting down gracefully');
  shutdownGracefully(0);
});

export default server;
