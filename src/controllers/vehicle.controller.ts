import { TypedRequestBody } from '#@types/express/index.js';
import { BaseController } from '#controllers/base.controller.js';
import { VehicleService } from '#services/vehicle.service.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { VehicleStatus } from '@prisma/client';
import { NextFunction, Response } from 'express';

export class VehicleController extends BaseController {
  constructor(private vehicleService: VehicleService) {
    super();
  }

  createVehicle = async (
    req: TypedRequestBody<{
      data: {
        currentOdometer?: number;
        currentStatus?: VehicleStatus;
        cvseInspectionExpiry?: Date;
        fuelType: string;
        insuranceExpiry?: Date;
        insurancePolicyNumber?: string;
        licensePlate: string;
        make: string;
        model: string;
        notes?: string;
        purchaseDate?: Date;
        purchasePrice?: number;
        registrationExpiry?: Date;
        terminalID: number;
        typeID?: number;
        vin: string;
        year: number;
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

      const companyID = req.user.companyId;
      const data = {
        ...req.body.data,
        companyID: companyID,
      };

      return await this.vehicleService.createVehicle(data);
    });
  };

  deleteVehicle = async (
    req: TypedRequestBody<{ id: number }>,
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

      return await this.vehicleService.deleteVehicle(req.body.id, companyID);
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
      data: Partial<{
        currentOdometer?: number;
        currentStatus?: VehicleStatus;
        cvseInspectionExpiry?: Date;
        fuelType: string;
        insuranceExpiry?: Date;
        insurancePolicyNumber?: string;
        isActive?: boolean;
        licensePlate: string;
        make: string;
        model: string;
        notes?: string;
        purchaseDate?: Date;
        purchasePrice?: number;
        registrationExpiry?: Date;
        terminalID: number;
        typeID?: number;
        vin: string;
        year: number;
      }>;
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

      return await this.vehicleService.updateVehicle(
        req.body.id,
        companyID,
        data,
      );
    });
  };
}
