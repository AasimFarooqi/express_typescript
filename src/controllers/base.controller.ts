import { successResponse } from '#utils/apiResponse.js';
import { NextFunction, Request, Response } from 'express';

export abstract class BaseController {
  protected async handleRequest<T>(
    _req: Request,
    res: Response,
    next: NextFunction,
    action: () => Promise<T>,
  ): Promise<void> {
    try {
      const result = await action();
      successResponse(res, result);
    } catch (error) {
      console.log(error, 'Error');
      next(error);
    }
  }
}
