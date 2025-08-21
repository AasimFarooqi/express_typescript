import { VehicleController } from '#controllers/vehicle.controller.js';
import { requireAuth } from '#middleware/authMiddleware.js';
import { validateRequest } from '#middleware/validateRequest.js';
import { VehicleService } from '#services/vehicle.service.js';
import {
  createVehicleSchema,
  deleteVehicleSchema,
  updateVehicleSchema,
} from '#validators/vehicle.validator.js';
import { Router } from 'express';

const router = Router();

const vehicleService = new VehicleService();
const vehicleController = new VehicleController(vehicleService);

router.post(
  '/create-vehicle',
  requireAuth,
  validateRequest(createVehicleSchema),
  vehicleController.createVehicle,
);
router.get('/list-vehicle', requireAuth, vehicleController.listVehicles);
router.delete(
  '/delete-vehicle',
  requireAuth,
  validateRequest(deleteVehicleSchema),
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

export default router;
