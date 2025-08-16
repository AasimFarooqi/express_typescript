import { successResponse } from '#utils/apiResponse.js';
import { NextFunction, Request, Response } from 'express';

export abstract class BaseController {
  protected async handleRequest(
    req: Request,
    res: Response,
    next: NextFunction,
    action: () => Promise<never>,
  ): Promise<void> {
    const result = await action();
    successResponse(res, result);
  }
}
