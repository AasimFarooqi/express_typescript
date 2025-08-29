import type { TypedRequestBody } from '#@types/express/index.js';
import type { Terminal } from '@prisma/client';

import { BaseController } from '#controllers/base.controller.js';
import { TerminalService } from '#services/terminal/terminal.service.js';
import { AppError } from '#utils/appError.js';
import { ErrorCode } from '#utils/errorCodes.js';
import { NextFunction, Request, Response } from 'express';

export class TerminalController extends BaseController {
  constructor(private terminalService: TerminalService) {
    super();
  }

  createTerminal = async (
    req: TypedRequestBody<{
      data: Omit<Terminal, 'createdAt' | 'id' | 'updatedAt'>;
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

      return await this.terminalService.createTerminal(data);
    });
  };

  deleteTerminal = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId || !req.params.terminalId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Terminal id not found',
          undefined,
          401,
        );
      }

      const companyId = req.user.companyId;
      const terminalId = Number(req.params.terminalId);

      return await this.terminalService.deleteTerminal(terminalId, companyId);
    });
  };

  getTerminalById = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      if (!req.user.companyId || !req.params.terminalId) {
        throw new AppError(
          ErrorCode.UNAUTHORIZED,
          true,
          'Company/Terminal id not found',
          undefined,
          401,
        );
      }

      const companyId = req.user.companyId;
      const terminalId = Number(req.params.terminalId);

      return await this.terminalService.getTerminalById(terminalId, companyId);
    });
  };

  listTerminals = async (
    req: TypedRequestBody<Request>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      return await this.terminalService.listTerminals();
    });
  };

  updateTerminal = async (
    req: TypedRequestBody<{
      data: Partial<Terminal>;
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

      return await this.terminalService.updateTerminal(
        req.body.id,
        companyId,
        data,
      );
    });
  };
}
