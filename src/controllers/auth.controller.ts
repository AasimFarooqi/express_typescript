import type { TypedRequestBody } from '#@types/express/index.js';

import { BaseController } from '#controllers/base.controller.js';
import { AuthService } from '#services/auth.service.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { NextFunction, Response } from 'express';

export class AuthController extends BaseController {
  constructor(private authService: AuthService) {
    super();
  }

  login = async (
    req: TypedRequestBody<{ email: string; password: string }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      const userAgent = req.get('X-Client-Type')?.trim().toLowerCase() ?? '';

      const { email, password } = req.body;
      return await this.authService.login(email, password, res, userAgent);
    });
  };

  logout = async (
    req: TypedRequestBody<Request>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.userId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'User id not found',
          undefined,
          401,
        );
      }
      const userAgent = req.get('X-Client-Type')?.trim().toLowerCase() ?? '';

      await this.authService.logout(req.user.userId, userAgent, res);
      return { message: 'Logged out successfully' };
    });
  };
}
