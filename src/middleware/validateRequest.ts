import { ValidationError } from '#utils/errorHandler.js';
import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';

export const validateRequest = (schema: z.ZodObject) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      const validatedData = schema.parse({
        body: req.body as unknown,
        headers: req.headers,
        params: req.params,
        query: req.query,
      });

      req.body = validatedData.body;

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
