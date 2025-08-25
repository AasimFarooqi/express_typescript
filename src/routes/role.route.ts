import { RoleController } from '#controllers/role.controller.js';
import { requireAuth } from '#middleware/authMiddleware.js';
import { cache } from '#middleware/cacheMiddleware.js';
import { RoleService } from '#services/role.service.js';
import { Router } from 'express';

const router = Router();

const roleService = new RoleService();
const roleController = new RoleController(roleService);

router.get(
  '/list-roles',
  requireAuth,
  cache({ duration: 300 }),
  roleController.listRoles,
);

export default router;
