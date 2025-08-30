import { DashboardCountController } from '#controllers/dashboard/dashboardCount.controller.js';
import { requireAuth } from '#middleware/authMiddleware.js';
import { cache } from '#middleware/cacheMiddleware.js';
import { DashboardCountService } from '#services/dashboard/dashboardCount.service.js';
import { Router } from 'express';

const router = Router();

const dashboardCountService = new DashboardCountService();
const dashboardCountController = new DashboardCountController(
  dashboardCountService,
);

router.get(
  '/count',
  requireAuth,
  cache({ duration: 300 }),
  dashboardCountController.getDashboardCounts,
);

export default router;
