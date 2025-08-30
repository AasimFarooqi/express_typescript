import { errorHandler } from '#middleware/errorHandler.js';
import { loggingMiddleware } from '#middleware/loggingMiddleware.js';
import { notFoundHandler } from '#middleware/notFound.js';
import { compressionMiddleware } from '#middleware/performanceMiddleware.js';
import { apiLimiter } from '#middleware/rateLimiter.js';
import { authLimiter } from '#middleware/rateLimiter.js';
import { requestId } from '#middleware/requestId.js';
import { setupSecurityHeaders } from '#middleware/securityHeaders.js';
import authRoutes from '#routes/auth.route.js';
import dashboardRoutes from '#routes/dashboard.route.js';
import driverRoutes from '#routes/driver.route.js';
import managerRoutes from '#routes/manager.route.js';
import managerDriverRoutes from '#routes/managerDriver.route.js';
import managerVehicleRoutes from '#routes/managerVehicle.route.js';
import roleRoutes from '#routes/role.route.js';
import s3Routes from '#routes/s3.route.js';
import terminalRoutes from '#routes/terminal.route.js';
import userRoutes from '#routes/user.route.js';
import vehicleRoutes from '#routes/vehicle.route.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import { ErrorRequestHandler } from 'express';
import 'dotenv/config';

const app = express();

app.set('trust proxy', 1); /* Only to be used if behind proxy */

const setupMiddleware = (app: express.Application) => {
  // Security
  app.use(requestId);
  setupSecurityHeaders(app as express.Express);
  app.use(cors({ credentials: true, origin: process.env.FRONTEND_URL }));

  // Performance
  app.use(compressionMiddleware);

  // Data json and cookie parser
  app.use(express.json());
  app.use(cookieParser());

  // Monitoring
  app.use(loggingMiddleware);

  // Rate Limiting
  app.use('/api/auth', authLimiter);
  app.use('/api', apiLimiter);
};

setupMiddleware(app);

// Routes
app.get('/', (_req, res) => {
  res.json({ message: '🚀 Hello' });
});

// Health Check
app.get('/health', (_req, res) => {
  res.json({
    memoryUsage: process.memoryUsage(),
    status: 'ok',
    timestamp: new Date(),
    uptime: process.uptime(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/vehicle', vehicleRoutes);
app.use('/api/manager-vehicle', managerVehicleRoutes);
app.use('/api/user', userRoutes);
app.use('/api/terminal', terminalRoutes);
app.use('/api/manager', managerRoutes);
app.use('/api/driver', driverRoutes);
app.use('/api/manager-driver', managerDriverRoutes);
app.use('/api/role', roleRoutes);
app.use('/api/s3', s3Routes);
app.use('/api/dashboard', dashboardRoutes);

// Add this as the last middleware (before error handler)
app.use(notFoundHandler);

// Error Handler should be last
const errorMiddleware: ErrorRequestHandler = (err, req, res, next) => {
  errorHandler(err as Error, req, res, next);
};

app.use(errorMiddleware);

export default app;
