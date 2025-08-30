import type { TypedRequestBody } from '#@types/express/index.js';
import type { Vehicle } from '@prisma/client';

import { BaseController } from '#controllers/base.controller.js';
import { S3Service } from '#services/s3.service.js';
import { VehicleService } from '#services/vehicle/vehicle.service.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { NextFunction, Request, Response } from 'express';

export class ManagerVehicleController extends BaseController {
  constructor(
    private vehicleService: VehicleService,
    private s3Service: S3Service,
  ) {
    super();
  }

  createVehicle = async (
    req: TypedRequestBody<{
      data: Omit<Vehicle, 'createdAt' | 'id' | 'terminalId' | 'updatedAt'>;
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

      const companyId = req.user.companyId;
      const terminalId = req.user.terminalId;
      const data = {
        ...req.body.data,
        companyId: companyId,
        terminalId: terminalId,
      };

      return await this.vehicleService.createVehicle(data);
    });
  };

  deleteManagerVehicleImage = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (
        !req.user.companyId ||
        !req.params.vehicleId ||
        !req.user.terminalId
      ) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Vehicle/Terminal id not found',
          undefined,
          401,
        );
      }

      const companyId = req.user.companyId;
      const vehicleId = Number(req.params.vehicleId);
      const [imageUrl, terminalId] = await this.vehicleService.getImageUrlById(
        vehicleId,
        companyId,
      );

      if (req.user.terminalId !== terminalId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Terminal mismatch, request denied',
          undefined,
          401,
        );
      }

      await this.vehicleService.updateVehicle(vehicleId, companyId, {
        image: null,
      });

      if (imageUrl) {
        return await this.s3Service.deleteFile(imageUrl);
      }

      return 'No image to delete';
    });
  };

  deleteVehicle = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (
        !req.user.companyId ||
        !req.params.vehicleId ||
        !req.user.terminalId
      ) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Vehicle/Terminal id not found',
          undefined,
          401,
        );
      }

      const companyId = req.user.companyId;
      const vehicleId = Number(req.params.vehicleId);

      const [imageUrl, terminalId] = await this.vehicleService.getImageUrlById(
        vehicleId,
        companyId,
      );

      if (req.user.terminalId !== terminalId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Terminal mismatch, request denied',
          undefined,
          401,
        );
      }

      await this.vehicleService.deleteVehicle(vehicleId, companyId);
      if (imageUrl) {
        await this.s3Service.deleteFile(imageUrl);
      }

      return 'vehicle deleted successfully';
    });
  };

  getVehicleById = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (
        !req.user.companyId ||
        !req.params.vehicleId ||
        !req.user.terminalId
      ) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Vehicle/Terminal id not found',
          undefined,
          401,
        );
      }

      const companyId = req.user.companyId;
      const vehicleId = Number(req.params.vehicleId);

      const getVehicle = await this.vehicleService.getVehicleById(
        vehicleId,
        companyId,
      );

      if (req.user.terminalId !== getVehicle.terminalId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Terminal mismatch, request denied',
          undefined,
          401,
        );
      }

      return getVehicle;
    });
  };

  listVehicles = async (
    req: Request,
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
      if (!req.user.companyId || !req.user.terminalId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Terminal id not found',
          undefined,
          401,
        );
      }

      const companyId = req.user.companyId;

      const getVehicle = await this.vehicleService.getVehicleById(
        req.body.id,
        companyId,
      );

      if (req.user.terminalId !== getVehicle.terminalId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Terminal mismatch, request denied',
          undefined,
          401,
        );
      }

      return await this.vehicleService.updateVehicle(
        req.body.id,
        companyId,
        req.body.data,
      );
    });
  };
}
