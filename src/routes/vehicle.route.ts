import { VehicleController } from '#controllers/vehicle/vehicle.controller.js';
import { requireAuth } from '#middleware/authMiddleware.js';
import { validateRequest } from '#middleware/validateRequest.js';
import { S3Service } from '#services/s3.service.js';
import { VehicleService } from '#services/vehicle/vehicle.service.js';
import {
  createVehicleSchema,
  updateVehicleSchema,
} from '#validators/vehicle.validator.js';
import { Router } from 'express';

const router = Router();

const vehicleService = new VehicleService();
const s3Service = new S3Service();
const vehicleController = new VehicleController(vehicleService, s3Service);

router.post(
  '/create-vehicle',
  requireAuth,
  validateRequest(createVehicleSchema),
  vehicleController.createVehicle,
);
router.get('/list-vehicle', requireAuth, vehicleController.listVehicles);
router.delete(
  '/delete-vehicle/:vehicleId',
  requireAuth,
  vehicleController.deleteVehicle,
);
router.put(
  '/update-vehicle',
  requireAuth,
  validateRequest(updateVehicleSchema),
  vehicleController.updateVehicle,
);
router.get(
  '/get-vehicle/:vehicleId',
  requireAuth,
  vehicleController.getVehicleById,
);
router.delete(
  '/delete-vehicle-image/:vehicleId',
  requireAuth,
  vehicleController.deleteVehicleImage,
);

export default router;
