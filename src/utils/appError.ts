import { ErrorCode } from "./errorCodes.js";

export class AppError extends Error {
  public readonly code: ErrorCode;
  public readonly details?: unknown;
  public readonly isOperational: boolean;
  public readonly statusCode: number;

  constructor(
    code: ErrorCode = ErrorCode.INTERNAL_SERVER_ERROR,
    isOperational = true,
    message: string,
    details?: unknown,
    statusCode = 500,
  ) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = isOperational;
    this.details = details;

    Error.captureStackTrace(this, this.constructor);
  }
}

export const isAppError = (error: unknown): error is AppError => {
  return error instanceof AppError;
};
