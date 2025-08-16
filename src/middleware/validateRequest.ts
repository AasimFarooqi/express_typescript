import { ValidationError } from '#utils/errorHandler.js';
import { NextFunction, Request, Response } from 'express';
import * as z from 'zod';

export const validateRequest = (schema: z.ZodObject) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      schema.parse({
        body: req.body as unknown,
        headers: req.headers,
        params: req.params,
        query: req.query,
      });
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        next(
          new ValidationError(error.issues[0]?.message ?? 'Validation failed'),
        );
        return;
      }
      next(new ValidationError('Invalid request data'));
    }
  };
};
