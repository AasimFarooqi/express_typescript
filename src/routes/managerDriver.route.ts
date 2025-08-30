import { ManagerDriverController } from '#controllers/driver/managerDriver.controller.js';
import { requireAuth } from '#middleware/authMiddleware.js';
import { validateRequest } from '#middleware/validateRequest.js';
import { CompanyService } from '#services/company.service.js';
import { DriverService } from '#services/driver/driver.service.js';
import { S3Service } from '#services/s3.service.js';
import { UserService } from '#services/user/user.service.js';
import {
  createManagerDriverSchema,
  updateManagerDriverSchema,
} from '#validators/managerDriver.validator.js';
import { Router } from 'express';

const router = Router();

const driverService = new DriverService();
const userService = new UserService();
const companyService = new CompanyService();
const s3Service = new S3Service();
const managerDriverController = new ManagerDriverController(
  driverService,
  userService,
  companyService,
  s3Service,
);

router.post(
  '/create-driver',
  requireAuth,
  validateRequest(createManagerDriverSchema),
  managerDriverController.createDriver,
);
router.get('/list-driver', requireAuth, managerDriverController.listDrivers);
router.delete(
  '/delete-driver/:driverId',
  requireAuth,
  managerDriverController.deleteDriver,
);
router.put(
  '/update-driver',
  requireAuth,
  validateRequest(updateManagerDriverSchema),
  managerDriverController.updateDriver,
);
router.get(
  '/get-driver/:driverId',
  requireAuth,
  managerDriverController.getDriverById,
);
router.delete(
  '/delete-driver-image/:driverId',
  requireAuth,
  managerDriverController.deleteManagerDriverImage,
);

export default router;
