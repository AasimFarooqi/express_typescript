import { BaseController } from '#controllers/base.controller.js';
import { DashboardCountService } from '#services/dashboard/dashboardCount.service.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { NextFunction, Request, Response } from 'express';

export class DashboardCountController extends BaseController {
  constructor(private dashboardCountService: DashboardCountService) {
    super();
  }

  getDashboardCounts = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'You are not authorized',
          undefined,
          401,
        );
      }

      const companyId = req.user.companyId;
      const terminalCount =
        await this.dashboardCountService.terminalCount(companyId);
      const managerCount =
        await this.dashboardCountService.managerCount(companyId);
      const vehicleCount =
        await this.dashboardCountService.vehicleCount(companyId);
      const driverCount =
        await this.dashboardCountService.driverCount(companyId);

      return [
        { terminalCount: terminalCount },
        { managerCount: managerCount },
        { vehicleCount: vehicleCount },
        { driverCount: driverCount },
      ];
    });
  };
}
