import { AuthController } from '#controllers/auth.controller.js';
import { requireAuth } from '#middleware/authMiddleware.js';
// import { verificationLimiter } from '#middleware/rateLimiter.js';
import { validateRequest } from '#middleware/validateRequest.js';
import { AuthService } from '#services/auth.service.js';
import { loginSchema } from '#validators/auth.validator.js';
import { Router } from 'express';

const router = Router();

const authService = new AuthService();
const authController = new AuthController(authService);

router.post('/login', validateRequest(loginSchema), authController.login);
router.get('/logout', requireAuth, authController.logout);

export default router;
