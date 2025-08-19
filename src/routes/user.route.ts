import { UserController } from '#controllers/user.controller.js';
import { requireAuth } from '#middleware/authMiddleware.js';
import { cache } from '#middleware/cacheMiddleware.js';
import { validateRequest } from '#middleware/validateRequest.js';
import { UserService } from '#services/user.service.js';
import {
  getUserByIdSchema,
  updateUserSchema,
} from '#validators/user.validator.js';
import { Router } from 'express';

const router = Router();

const userService = new UserService();
const userController = new UserController(userService);

router.post(
  '/get-user',
  requireAuth,
  validateRequest(getUserByIdSchema),
  cache({ duration: 300 }),
  userController.getUserById,
);
router.put(
  '/update-user',
  requireAuth,
  validateRequest(updateUserSchema),
  userController.updateUser,
);

export default router;
