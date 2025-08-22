import { TypedRequestBody } from '#@types/express/index.js';
import { BaseController } from '#controllers/base.controller.js';
import { UserService } from '#services/user.service.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { User } from '@prisma/client';
import { NextFunction, Request, Response } from 'express';

export class UserController extends BaseController {
  constructor(private userService: UserService) {
    super();
  }

  getUserById = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId && !req.user.userId && !req.user.roleId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'You are not authorized',
          undefined,
          401,
        );
      }

      const companyID = req.user.companyId;
      const userID = req.user.userId;
      const roleID = req.user.roleId;

      return await this.userService.getUserById(userID, companyID, roleID);
    });
  };

  updateUser = async (
    req: TypedRequestBody<{
      data: Partial<User>;
      id: number;
    }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company id not found',
          undefined,
          401,
        );
      }

      const companyID = req.user.companyId;
      const data = {
        ...req.body.data,
        companyID: companyID,
      };

      return await this.userService.updateUser(req.body.id, companyID, data);
    });
  };
}
