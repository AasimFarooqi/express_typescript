import { ManagerVehicleController } from '#controllers/managerVehicle.controller.js';
import { requireAuth } from '#middleware/authMiddleware.js';
import { validateRequest } from '#middleware/validateRequest.js';
import { VehicleService } from '#services/vehicle.service.js';
import {
  createManagerVehicleSchema,
  updateManagerVehicleSchema,
} from '#validators/managerVehicle.validator.js';
import { Router } from 'express';

const router = Router();

const vehicleService = new VehicleService();
const vehicleController = new ManagerVehicleController(vehicleService);

router.post(
  '/create-manager-vehicle',
  requireAuth,
  validateRequest(createManagerVehicleSchema),
  vehicleController.createVehicle,
);
router.get(
  '/list-manager-vehicle',
  requireAuth,
  vehicleController.listVehicles,
);
router.delete(
  '/delete-manager-vehicle/:vehicleId',
  requireAuth,
  vehicleController.deleteVehicle,
);
router.put(
  '/update-manager-vehicle',
  requireAuth,
  validateRequest(updateManagerVehicleSchema),
  vehicleController.updateVehicle,
);
router.get(
  '/get-manager-vehicle/:vehicleId',
  requireAuth,
  vehicleController.getVehicleById,
);

export default router;
