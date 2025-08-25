import { BaseController } from '#controllers/base.controller.js';
import { RoleService } from '#services/role.service.js';
import { NextFunction, Request, Response } from 'express';

export class RoleController extends BaseController {
  constructor(private roleService: RoleService) {
    super();
  }

  listRoles = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    await this.handleRequest(req, res, next, async () => {
      return await this.roleService.listRoles();
    });
  };
}
