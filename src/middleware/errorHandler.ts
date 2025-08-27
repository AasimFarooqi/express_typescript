import { errorResponse } from '#utils/apiResponse.js';
import { ErrorHandler } from '#utils/errorHandler.js';
import { NextFunction, Request, Response } from 'express';

export const errorHandler = (
  error: Error,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
): void => {
  const appError = ErrorHandler(error, 'ErrorHandler');
  errorResponse(res, appError.message, appError.statusCode);
};
