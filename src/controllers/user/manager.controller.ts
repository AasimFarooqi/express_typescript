import type { TypedRequestBody } from '#@types/express/index.js';
import type { User } from '@prisma/client';

import { BaseController } from '#controllers/base.controller.js';
import { S3Service } from '#services/s3.service.js';
import { UserService } from '#services/user/user.service.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import bcrypt from 'bcryptjs';
import { NextFunction, Request, Response } from 'express';

export class ManagerController extends BaseController {
  constructor(
    private userService: UserService,
    private s3Service: S3Service,
  ) {
    super();
  }

  createManager = async (
    req: TypedRequestBody<{
      data: Omit<
        User,
        'createdAt' | 'id' | 'passwordHash' | 'tokenVersion' | 'updatedAt'
      > & {
        password?: string;
      };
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

      if (!req.body.data.password) {
        throw new AppError(
          ErrorCode.BAD_REQUEST,
          true,
          'Password field is required',
          undefined,
          400,
        );
      }

      const hashedPassword = await bcrypt.hash(req.body.data.password, 12);

      delete req.body.data.password;

      const companyId = req.user.companyId;
      const data = {
        ...req.body.data,
        companyId: companyId,
        passwordHash: hashedPassword,
        roleId: 3,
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
      if (!req.user.companyId || !req.params.managerId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Manager id not found',
          undefined,
          401,
        );
      }

      const companyId = req.user.companyId;
      const managerId = Number(req.params.managerId);

      const [imageUrl] = await this.userService.getImageUrlById(
        managerId,
        companyId,
      );

      await this.userService.deleteUser(managerId, companyId);
      if (imageUrl) {
        await this.s3Service.deleteFile(imageUrl);
      }

      return 'Manager deleted successfully';
    });
  };

  deleteManagerImage = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId || !req.params.managerId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Manager id not found',
          undefined,
          401,
        );
      }

      const companyId = req.user.companyId;
      const managerId = Number(req.params.managerId);
      const [imageUrl] = await this.userService.getImageUrlById(
        managerId,
        companyId,
      );

      await this.userService.updateUser(managerId, companyId, { image: null });

      if (imageUrl) {
        return await this.s3Service.deleteFile(imageUrl);
      }

      return 'No image to delete';
    });
  };

  getManagerById = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId || !req.params.managerId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Manager id not found',
          undefined,
          401,
        );
      }

      const companyId = req.user.companyId;
      const managerId = Number(req.params.managerId);

      return await this.userService.getUserById(managerId, companyId);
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

      const companyId = req.user.companyId;
      const roleId = 3;
      return await this.userService.listUsers(companyId, roleId);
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

      const companyId = req.user.companyId;

      return await this.userService.updateUser(
        req.body.id,
        companyId,
        req.body.data,
      );
    });
  };
}
