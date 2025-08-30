import type { TypedRequestBody } from '#@types/express/index.js';
import type { Driver, User } from '@prisma/client';

import { BaseController } from '#controllers/base.controller.js';
import { CompanyService } from '#services/company.service.js';
import { DriverService } from '#services/driver/driver.service.js';
import { S3Service } from '#services/s3.service.js';
import { UserService } from '#services/user/user.service.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { NextFunction, Request, Response } from 'express';

const prisma = new PrismaClient();

export class ManagerDriverController extends BaseController {
  constructor(
    private driverService: DriverService,
    private userService: UserService,
    private companyService: CompanyService,
    private s3Service: S3Service,
  ) {
    super();
  }

  createDriver = async (
    req: TypedRequestBody<{
      data: Omit<
        Driver & User,
        | 'createdAt'
        | 'employeeId'
        | 'id'
        | 'passwordHash'
        | 'terminalId'
        | 'tokenVersion'
        | 'updatedAt'
      > & { password: string };
    }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId || !req.user.terminalId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Terminal id not found',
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

      return await prisma.$transaction(async (tx) => {
        const getCompany = await this.companyService.getCompanyById(
          req.user.companyId,
          tx,
        );

        const hashedPassword = await bcrypt.hash(req.body.data.password, 12);

        const companyId = getCompany.id;
        const userData = {
          companyId: getCompany.id,
          email: req.body.data.email,
          firstName: req.body.data.firstName,
          image: req.body.data.image,
          isActive: req.body.data.isActive || true,
          lastLogin: req.body.data.lastLogin ?? null,
          lastName: req.body.data.lastName,
          passwordHash: hashedPassword,
          phone: req.body.data.phone,
          roleId: 4,
          terminalId: req.user.terminalId,
          timezone: req.body.data.timezone ?? null,
        };

        const user = await this.userService.createUser(userData, tx);

        const companyPrefix = getCompany.prefix ?? '';
        const employeeId = `${companyPrefix}${user.id.toString().padStart(5, '0')}`;

        const driverData = {
          abstractFilePath: req.body.data.abstractFilePath ?? null,
          companyId: companyId,
          currentStatus: req.body.data.currentStatus,
          currentVehicleId: req.body.data.currentVehicleId ?? null,
          employeeId: employeeId,
          hireDate: req.body.data.hireDate,
          isActive: req.body.data.isActive || true,
          licenseClass: req.body.data.licenseClass,
          licenseExpiry: req.body.data.licenseExpiry,
          licenseNumber: req.body.data.licenseNumber,
          sinExpiry: req.body.data.sinExpiry ?? null,
          sinNumber: req.body.data.sinNumber,
          terminalId: req.user.terminalId,
          userId: user.id,
        };

        return await this.driverService.createDriver(driverData, tx);
      });
    });
  };

  deleteDriver = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId || !req.params.driverId || !req.user.terminalId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Driver/Terminal id not found',
          undefined,
          401,
        );
      }

      const companyId = req.user.companyId;
      const driverId = Number(req.params.driverId);

      const imageUrl = await prisma.$transaction(async (tx) => {
        const [imageUrl, userId, terminalId] =
          await this.driverService.getImageUrlById(driverId, companyId, tx);

        if (req.user.terminalId !== terminalId) {
          throw new AppError(
            ErrorCode.UNAUTHORIZED,
            true,
            'Terminal mismatch, request denied',
            undefined,
            401,
          );
        }

        await this.driverService.deleteDriver(driverId, companyId, tx);
        await this.userService.deleteUser(userId, companyId, tx);

        return imageUrl;
      });

      if (imageUrl) {
        await this.s3Service.deleteFile(imageUrl);
      }

      return 'Driver deleted successfully';
    });
  };

  deleteManagerDriverImage = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId || !req.params.driverId || !req.user.terminalId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Driver/Terminal id not found',
          undefined,
          401,
        );
      }

      const companyId = req.user.companyId;
      const driverId = Number(req.params.driverId);
      const [imageUrl, userId, terminalId] =
        await this.driverService.getImageUrlById(driverId, companyId);

      if (req.user.terminalId !== terminalId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Terminal mismatch, request denied',
          undefined,
          401,
        );
      }

      await this.userService.updateUser(userId, companyId, { image: null });

      if (imageUrl) {
        return await this.s3Service.deleteFile(imageUrl);
      }

      return 'No image to delete';
    });
  };

  getDriverById = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId || !req.params.driverId || !req.user.terminalId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Driver/Terminal id not found',
          undefined,
          401,
        );
      }

      const companyId = req.user.companyId;
      const driverId = Number(req.params.driverId);

      const getDriver = await this.driverService.getDriverById(
        driverId,
        companyId,
      );

      if (req.user.terminalId !== getDriver.terminalId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Terminal mismatch, request denied',
          undefined,
          401,
        );
      }

      return getDriver;
    });
  };

  listDrivers = async (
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

      return await this.driverService.listDrivers(req);
    });
  };

  updateDriver = async (
    req: TypedRequestBody<{
      data: Partial<Driver & User>;
      id: number;
    }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId || !req.user.userId || !req.user.terminalId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/User/Terminal id not found',
          undefined,
          401,
        );
      }

      return await prisma.$transaction(async (tx) => {
        const companyId = req.user.companyId;
        const getDriver = await this.driverService.getDriverById(
          req.body.id,
          companyId,
          tx,
        );

        if (req.user.terminalId !== getDriver.terminalId) {
          throw new AppError(
            ErrorCode.UNAUTHORIZED,
            true,
            'Terminal mismatch, request denied',
            undefined,
            401,
          );
        }

        const getUser = await this.userService.getUserById(
          getDriver.userId,
          companyId,
          tx,
        );

        const userData = {
          email: req.body.data.email ?? getUser.email,
          firstName: req.body.data.firstName ?? getUser.firstName,
          image: req.body.data.image ?? getUser.image,
          isActive: req.body.data.isActive ?? getUser.isActive,
          lastLogin: req.body.data.lastLogin ?? getUser.lastLogin,
          lastName: req.body.data.lastName ?? getUser.lastName,
          phone: req.body.data.phone ?? getUser.phone,
          timezone: req.body.data.timezone ?? getUser.timezone,
        };

        await this.userService.updateUser(getUser.id, companyId, userData, tx);

        const driverData = {
          abstractFilePath:
            req.body.data.abstractFilePath ?? getDriver.abstractFilePath,
          currentStatus: req.body.data.currentStatus ?? getDriver.currentStatus,
          currentVehicleId:
            req.body.data.currentVehicleId ?? getDriver.currentVehicleId,
          hireDate: req.body.data.hireDate ?? getDriver.hireDate,
          isActive: req.body.data.isActive ?? getDriver.isActive,
          licenseClass: req.body.data.licenseClass ?? getDriver.licenseClass,
          licenseExpiry: req.body.data.licenseExpiry ?? getDriver.licenseExpiry,
          licenseNumber: req.body.data.licenseNumber ?? getDriver.licenseNumber,
          sinExpiry: req.body.data.sinExpiry ?? getDriver.sinExpiry,
          sinNumber: req.body.data.sinNumber ?? getDriver.sinNumber,
        };

        return await this.driverService.updateDriver(
          req.body.id,
          companyId,
          driverData,
          tx,
        );
      });
    });
  };
}
