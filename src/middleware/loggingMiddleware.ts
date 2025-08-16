import logger from '#config/logger.js';
import { NextFunction, Request, Response } from 'express';

export const loggingMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const startTime = Date.now();

  res.on('finish', () => {
    const logData = {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      body:
        process.env.NODE_ENV === 'development' &&
        Object.keys((req.body as unknown) ?? {}).length
          ? req.body
          : undefined,
      context: 'HttpRequest',
      // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
      duration: `${Date.now() - startTime}ms`,
      ip: req.ip,
      method: req.method,
      query: Object.keys(req.query).length ? req.query : undefined,
      requestId: req.requestId,
      status: res.statusCode,
      url: req.originalUrl,
      userAgent: req.get('user-agent'),
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
      userId: req.user?.userId,
    };

    if (res.statusCode >= 400) {
      logger.error(logData, 'Request failed');
    } else {
      logger.info(logData, 'Request completed');
    }
  });

  next();
};
