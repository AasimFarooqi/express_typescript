import { TypedRequestBody } from '#@types/express/index.js';
import { BaseController } from '#controllers/base.controller.js';
import { VehicleService } from '#services/vehicle.service.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { Vehicle } from '@prisma/client';
import { NextFunction, Request, Response } from 'express';

export class VehicleController extends BaseController {
  constructor(private vehicleService: VehicleService) {
    super();
  }

  createVehicle = async (
    req: TypedRequestBody<{
      data: Omit<Vehicle, 'createdAt' | 'id' | 'updatedAt'>;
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
      const data = {
        ...req.body.data,
        companyId: companyId,
      };

      return await this.vehicleService.createVehicle(data);
    });
  };

  deleteVehicle = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId && !req.params.vehicleId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Vehicle id not found',
          undefined,
          401,
        );
      }

      const companyId = req.user.companyId;
      const vehicleId = Number(req.params.vehicleId);

      return await this.vehicleService.deleteVehicle(vehicleId, companyId);
    });
  };

  getVehicleById = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId && !req.params.vehicleId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Vehicle id not found',
          undefined,
          401,
        );
      }

      const companyId = req.user.companyId;
      const vehicleId = Number(req.params.vehicleId);

      return await this.vehicleService.getVehicleById(vehicleId, companyId);
    });
  };

  listVehicles = async (
    req: TypedRequestBody<Request>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      return await this.vehicleService.listVehicles();
    });
  };

  updateVehicle = async (
    req: TypedRequestBody<{
      data: Partial<Vehicle>;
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
      const data = {
        ...req.body.data,
        companyId: companyId,
      };

      return await this.vehicleService.updateVehicle(
        req.body.id,
        companyId,
        data,
      );
    });
  };
}
