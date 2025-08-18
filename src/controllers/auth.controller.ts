import { TypedRequestBody } from '#@types/express/index.js';
import { BaseController } from '#controllers/base.controller.js';
import { AuthService } from '#services/auth.service.js';
// import { AppError } from '#utils/appError';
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

  test = () => {
    //
  };
}
