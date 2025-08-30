import { ManagerVehicleController } from '#controllers/vehicle/managerVehicle.controller.js';
import { requireAuth } from '#middleware/authMiddleware.js';
import { validateRequest } from '#middleware/validateRequest.js';
import { S3Service } from '#services/s3.service.js';
import { VehicleService } from '#services/vehicle/vehicle.service.js';
import {
  createManagerVehicleSchema,
  updateManagerVehicleSchema,
} from '#validators/managerVehicle.validator.js';
import { Router } from 'express';

const router = Router();

const vehicleService = new VehicleService();
const s3Service = new S3Service();
const managerVehicleController = new ManagerVehicleController(
  vehicleService,
  s3Service,
);

router.post(
  '/create-vehicle',
  requireAuth,
  validateRequest(createManagerVehicleSchema),
  managerVehicleController.createVehicle,
);
router.get('/list-vehicle', requireAuth, managerVehicleController.listVehicles);
router.delete(
  '/delete-vehicle/:vehicleId',
  requireAuth,
  managerVehicleController.deleteVehicle,
);
router.put(
  '/update-vehicle',
  requireAuth,
  validateRequest(updateManagerVehicleSchema),
  managerVehicleController.updateVehicle,
);
router.get(
  '/get-vehicle/:vehicleId',
  requireAuth,
  managerVehicleController.getVehicleById,
);
router.delete(
  '/delete-vehicle-image/:vehicleId',
  requireAuth,
  managerVehicleController.deleteManagerVehicleImage,
);

export default router;
