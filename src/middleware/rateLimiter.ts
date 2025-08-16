import { ipKeyGenerator, rateLimit } from 'express-rate-limit';

export const authLimiter = rateLimit({
  keyGenerator: (req) => {
    const ip = req.ip ?? (req.headers['x-forwarded-for'] as string);

    return ipKeyGenerator(ip);
  },
  legacyHeaders: false,
  max: 50,
  message: {
    message: 'Too many login attempts, please try again later',
    success: false,
  },
  skipSuccessfulRequests: true,
  standardHeaders: true,
  windowMs: 15 * 60 * 1000,
});

export const apiLimiter = rateLimit({
  legacyHeaders: false,
  max: 50,
  message: {
    message: 'Too many requests, please try again later',
    success: false,
  },
  standardHeaders: true,
  windowMs: 15 * 60 * 1000,
});

export const verificationLimiter = rateLimit({
  max: 3,
  message: {
    message: 'Too many verification attempts, please try again later',
    success: false,
  },
  windowMs: 60 * 60 * 1000,
});
