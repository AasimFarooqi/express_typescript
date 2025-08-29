import { DriverController } from '#controllers/driver/driver.controller.js';
import { requireAuth } from '#middleware/authMiddleware.js';
import { validateRequest } from '#middleware/validateRequest.js';
import { CompanyService } from '#services/company.service.js';
import { DriverService } from '#services/driver/driver.service.js';
import { S3Service } from '#services/s3.service.js';
import { UserService } from '#services/user/user.service.js';
import {
  createDriverSchema,
  updateDriverSchema,
} from '#validators/driver.validator.js';
import { Router } from 'express';

const router = Router();

const driverService = new DriverService();
const userService = new UserService();
const companyService = new CompanyService();
const s3Service = new S3Service();
const driverController = new DriverController(
  driverService,
  userService,
  companyService,
  s3Service,
);

router.post(
  '/create-driver',
  requireAuth,
  validateRequest(createDriverSchema),
  driverController.createDriver,
);
router.get('/list-driver', requireAuth, driverController.listDrivers);
router.delete(
  '/delete-driver/:driverId',
  requireAuth,
  driverController.deleteDriver,
);
router.put(
  '/update-driver',
  requireAuth,
  validateRequest(updateDriverSchema),
  driverController.updateDriver,
);
router.get(
  '/get-driver/:driverId',
  requireAuth,
  driverController.getDriverById,
);
router.delete(
  '/delete-driver-image/:driverId',
  requireAuth,
  driverController.deleteDriverImage,
);

export default router;
