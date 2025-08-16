import { successResponse } from '#utils/apiResponse.js';
import { NextFunction, Request, Response } from 'express';

export abstract class BaseController {
  protected async handleRequest<T>(
    req: Request,
    res: Response,
    next: NextFunction,
    action: () => Promise<T>,
  ): Promise<void> {
    const result = await action();
    successResponse(res, result);
  }
}
