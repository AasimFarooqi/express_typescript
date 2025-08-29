import type { TypedRequestBody } from '#@types/express/index.js';
import type { Vehicle } from '@prisma/client';

import { BaseController } from '#controllers/base.controller.js';
import { S3Service } from '#services/s3.service.js';
import { VehicleService } from '#services/vehicle/vehicle.service.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { NextFunction, Request, Response } from 'express';

export class VehicleController extends BaseController {
  constructor(
    private vehicleService: VehicleService,
    private s3Service: S3Service,
  ) {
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
      if (!req.user.companyId || !req.params.vehicleId) {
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

      const [imageUrl] = await this.vehicleService.getImageUrlById(
        vehicleId,
        companyId,
      );

      await this.vehicleService.deleteVehicle(vehicleId, companyId);
      if (imageUrl) {
        await this.s3Service.deleteFile(imageUrl);
      }

      return 'vehicle deleted successfully';
    });
  };

  deleteVehicleImage = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId || !req.params.vehicleId) {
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
      const [imageUrl] = await this.vehicleService.getImageUrlById(
        vehicleId,
        companyId,
      );

      await this.vehicleService.updateVehicle(vehicleId, companyId, {
        image: null,
      });

      if (imageUrl) {
        return await this.s3Service.deleteFile(imageUrl);
      }

      return 'No image to delete';
    });
  };

  getVehicleById = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId || !req.params.vehicleId) {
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
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      return await this.vehicleService.listVehicles(req);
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
