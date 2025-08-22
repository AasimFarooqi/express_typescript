import { TypedRequestBody } from '#@types/express/index.js';
import { BaseController } from '#controllers/base.controller.js';
import { UserService } from '#services/user.service.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { User } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { NextFunction, Request, Response } from 'express';

export class ManagerController extends BaseController {
  constructor(private userService: UserService) {
    super();
  }

  createManager = async (
    req: TypedRequestBody<{
      data: Omit<User, 'createdAt' | 'id' | 'passwordHash' | 'updatedAt'>;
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

      const hashedPassword = await bcrypt.hash(
        //@ts-expect-error for password if password not in body.data and not a string
        req.body.data.password as string,
        12,
      );

      if (!hashedPassword) {
        throw new AppError(
          ErrorCode.MISSING_REQUIRED_FIELD,
          true,
          'Password not found',
          undefined,
          422,
        );
      }

      //@ts-expect-error for password if password not in body.data
      delete req.body.data.password;

      const companyID = req.user.companyId;
      const data = {
        ...req.body.data,
        companyID: companyID,
        passwordHash: hashedPassword,
      };

      return await this.userService.createUser(data);
    });
  };

  deleteManager = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId && !req.params.managerId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Manager id not found',
          undefined,
          401,
        );
      }

      const companyID = req.user.companyId;
      const managerId = Number(req.params.managerId);

      return await this.userService.deleteUser(managerId, companyID);
    });
  };

  getManagerById = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId && !req.params.managerId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Manager id not found',
          undefined,
          401,
        );
      }

      const companyID = req.user.companyId;
      const managerId = Number(req.params.managerId);
      const roleId = Number(req.params.roleId);

      return await this.userService.getUserById(managerId, companyID, roleId);
    });
  };

  listManagers = async (
    req: Request,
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
      const roleID = Number(req.params.roleId);
      return await this.userService.listUsers(companyID, roleID);
    });
  };

  updateManager = async (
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
