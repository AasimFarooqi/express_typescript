import { TypedRequestBody } from '#@types/express/index.js';
import { BaseController } from '#controllers/base.controller.js';
import { CompanyService } from '#services/company.service.js';
import { DriverService } from '#services/driver.service.js';
import { UserService } from '#services/user.service.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { Driver, PrismaClient, User } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { NextFunction, Request, Response } from 'express';

const prisma = new PrismaClient();

export class DriverController extends BaseController {
  constructor(
    private driverService: DriverService,
    private userService: UserService,
    private companyService: CompanyService,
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
        | 'tokenVersion'
        | 'updatedAt'
      > & { password: string };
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

      return await prisma.$transaction(async (tx) => {
        const getCompany = await this.companyService.getCompanyById(
          req.user.companyId,
          tx,
        );

        const hashedPassword = await bcrypt.hash(req.body.data.password, 12);

        if (!hashedPassword) {
          throw new AppError(
            ErrorCode.MISSING_REQUIRED_FIELD,
            true,
            'Password not found',
            undefined,
            422,
          );
        }

        const companyId = getCompany.id;
        const userData = {
          companyId: getCompany.id,
          email: req.body.data.email,
          firstName: req.body.data.firstName,
          image: req.body.data.image,
          isActive: req.body.data.isActive || true,
          lastLogin: req.body.data.lastLogin ?? new Date(),
          lastName: req.body.data.lastName,
          passwordHash: hashedPassword,
          phone: req.body.data.phone,
          roleId: req.user.roleId,
          terminalId: req.body.data.terminalId,
          timezone: req.body.data.timezone ?? '',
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
          sinExpiry: req.body.data.sinExpiry ?? new Date(),
          sinNumber: req.body.data.sinNumber,
          terminalId: req.body.data.terminalId,
          userId: user.id,
        };

        return await this.driverService.createDriver(driverData, tx);
      });
    });
  };

  getDriverById = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId || !req.params.driverId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Driver id not found',
          undefined,
          401,
        );
      }

      const companyId = req.user.companyId;
      const driverId = Number(req.params.driverId);
      return await this.driverService.getDriverById(driverId, companyId);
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

      const companyId = req.user.companyId;
      return await this.driverService.listDrivers(companyId);
    });
  };

  //   updateDriver = async (
  //     req: TypedRequestBody<{
  //       data: Partial<Driver>;
  //       id: number;
  //     }>,
  //     res: Response,
  //     next: NextFunction,
  //   ): Promise<void> => {
  //     await this.handleRequest(req, res, next, async () => {
  //       if (!req.user.companyId) {
  //         throw new AppError(
  //           ErrorCode.UNAUTHORIZED,
  //           true,
  //           'Company id not found',
  //           undefined,
  //           401,
  //         );
  //       }

  //       return await prisma.$transaction(async (tx) => {
  //         const companyId = req.user.companyId;
  //         const data = {
  //           ...req.body.data,
  //           companyId: companyId,
  //         };

  //         return await this.driverService.updateDriver(
  //           req.body.id,
  //           companyId,
  //           data,
  //           tx,
  //         );
  //       });
  //     });
  //   };
}
