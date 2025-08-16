import { BaseController } from '#controllers/base.controller.js';
import { AuthService } from '#services/auth.service.js';
import { loginSchema } from '#validators/auth.validator.js';
// import { AppError } from '#utils/appError';
import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';

export class AuthController extends BaseController {
  constructor(private authService: AuthService) {
    super();
  }

  login = (req: Request, res: Response, next: NextFunction): void => {
    this.handleRequest(req, res, next, async () => {
      const { email, password } = req.body as z.infer<typeof loginSchema>;
      return await this.authService.login(email, password, res);
    });
  };
}
