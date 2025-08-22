import { ManagerController } from '#controllers/manager.controller.js';
import { requireAuth } from '#middleware/authMiddleware.js';
import { validateRequest } from '#middleware/validateRequest.js';
import { UserService } from '#services/user.service.js';
import {
  createUserSchema,
  updateUserSchema,
} from '#validators/user.validator.js';
import { Router } from 'express';

const router = Router();

const userService = new UserService();
const managerController = new ManagerController(userService);

router.post(
  '/create-manager',
  requireAuth,
  validateRequest(createUserSchema),
  managerController.createManager,
);
router.get(
  '/list-manager/:roleId',
  requireAuth,
  managerController.listManagers,
);
router.delete(
  '/delete-manager/:managerId',
  requireAuth,
  managerController.deleteManager,
);
router.put(
  '/update-manager/:roleId',
  requireAuth,
  validateRequest(updateUserSchema),
  managerController.updateManager,
);
router.get(
  '/get-manager/:roleId/:managerId',
  requireAuth,
  managerController.getManagerById,
);

export default router;
