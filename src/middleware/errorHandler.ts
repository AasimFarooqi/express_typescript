import logger from '#config/logger.js';
import { errorResponse } from '#utils/apiResponse.js';
import { AppError } from '#utils/appError.js';
import { NextFunction, Request, Response } from 'express';

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
): void => {
  logger.error({
    context: 'ErrorHandler',
    message: error.message,
    stack: error.stack,
  });

  if (error instanceof AppError) {
    errorResponse(res, error.message, error.statusCode);
    return;
  }

  errorResponse(res, 'Internal server error', 500);
};
