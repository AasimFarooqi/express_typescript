import { UserController } from '#controllers/user/user.controller.js';
import { requireAuth } from '#middleware/authMiddleware.js';
import { cache } from '#middleware/cacheMiddleware.js';
import { validateRequest } from '#middleware/validateRequest.js';
import { UserService } from '#services/user/user.service.js';
import { updateUserSchema } from '#validators/user.validator.js';
import { Router } from 'express';

const router = Router();

const userService = new UserService();
const userController = new UserController(userService);

router.get(
  '/get-user',
  requireAuth,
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
