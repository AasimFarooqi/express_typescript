import logger from '#config/logger.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { S3ServiceException } from '@aws-sdk/client-s3';
import { Prisma } from '@prisma/client';

export class DatabaseError extends AppError {
  constructor(message: string) {
    super(ErrorCode.DB_ERROR, true, message, undefined, 400);
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(ErrorCode.VALIDATION_ERROR, true, message, undefined, 400);
  }
}

export function ErrorHandler(error: unknown, context: string) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    const prismaError = handlePrismaError(error);
    logger.warn(
      {
        code: prismaError.code,
        context,
        message: prismaError.message,
        meta: error.meta,
        prismaCode: error.code,
        statusCode: prismaError.statusCode,
      },
      'Prisma error occurred',
    );
    return prismaError;
  }

  if (error instanceof AppError) {
    logger.warn(
      {
        code: error.code,
        context,
        details: error.details,
        message: error.message,
        stack: error.stack,
        statusCode: error.statusCode,
      },
      'Application error occurred',
    );
    return error;
  }

  if (error instanceof S3ServiceException) {
    const appError = new AppError(
      ErrorCode.S3_ERROR,
      true,
      error.message,
      error.$fault,
      error.$metadata.httpStatusCode ?? 500,
    );

    logger.warn(
      {
        code: error.$fault,
        context,
        details: error.name,
        message: error.message,
        stack: error.stack,
        statusCode: error.$metadata.httpStatusCode,
      },
      'S3 error occurred',
    );
    return appError;
  }

  // Log unknown errors
  const unknownError = new AppError(
    ErrorCode.INTERNAL_SERVER_ERROR,
    false,
    'Internal server error',
    undefined,
    500,
  );

  logger.error(
    {
      context,
      details: error instanceof Error ? error : undefined,
      error: error instanceof Error ? error.stack : JSON.stringify(error),
      message: error instanceof Error ? error.message : 'Unknown error',
    },
    'Unknown error occurred',
  );

  return unknownError;
}

export function handlePrismaError(
  error: Prisma.PrismaClientKnownRequestError,
): AppError {
  switch (error.code) {
    case 'P2002':
      return new AppError(
        ErrorCode.ALREADY_EXISTS,
        true,
        'Resource already exists',
        undefined,
        409,
      );
    case 'P2003':
      return new AppError(
        ErrorCode.CONFLICT,
        true,
        'Resource cannot be deleted',
        undefined,
        409,
      );
    case 'P2025':
      return new AppError(
        ErrorCode.NOT_FOUND,
        true,
        'Resource not found',
        undefined,
        404,
      );
    default:
      return new AppError(
        ErrorCode.DB_ERROR,
        false,
        'Database error',
        undefined,
        500,
      );
  }
}
