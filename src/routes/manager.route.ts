import { ManagerController } from '#controllers/user/manager.controller.js';
import { requireAuth } from '#middleware/authMiddleware.js';
import { validateRequest } from '#middleware/validateRequest.js';
import { S3Service } from '#services/s3.service.js';
import { UserService } from '#services/user/user.service.js';
import {
  createUserSchema,
  updateUserSchema,
} from '#validators/user.validator.js';
import { Router } from 'express';

const router = Router();

const userService = new UserService();
const s3Service = new S3Service();
const managerController = new ManagerController(userService, s3Service);

router.post(
  '/create-manager',
  requireAuth,
  validateRequest(createUserSchema),
  managerController.createManager,
);
router.get('/list-manager', requireAuth, managerController.listManagers);
router.delete(
  '/delete-manager/:managerId',
  requireAuth,
  managerController.deleteManager,
);
router.put(
  '/update-manager',
  requireAuth,
  validateRequest(updateUserSchema),
  managerController.updateManager,
);
router.get(
  '/get-manager/:managerId',
  requireAuth,
  managerController.getManagerById,
);
router.delete(
  '/delete-manager-image/:managerId',
  requireAuth,
  managerController.deleteManagerImage,
);

export default router;
