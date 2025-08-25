import { z } from 'zod';

export const createDriverSchema = z.object({
  body: z.object({
    data: z.object({
      abstractFilePath: z.string().optional(),
      currentStatus: z
        .enum([
          'AVAILABLE',
          'ON_DUTY',
          'ON_ROUTE',
          'ON_BREAK',
          'OFF_DUTY',
          'UNAVAILABLE',
        ])
        .optional(),
      currentVehicleID: z.number().optional(),
      email: z.email(),
      employeeID: z.string(),
      firstName: z.string(),
      hireDate: z.string().pipe(z.coerce.date()),
      image: z.string().optional(),
      isActive: z.boolean().optional(),
      lastLogin: z.string().pipe(z.coerce.date()).optional(),
      lastName: z.string(),
      licenseClass: z.string(),
      licenseExpiry: z.string().pipe(z.coerce.date()),
      licenseNumber: z.string(),
      password: z.string(),
      phone: z.string().optional(),
      sinExpiry: z.string().pipe(z.coerce.date()).optional(),
      sinNumber: z.string(),
      terminalId: z.number().optional(),
      timezone: z.string().optional(),
      userId: z.number().optional(),
    }),
  }),
});

export const updateDriverSchema = z.object({
  body: z.object({
    data: z.object({
      abstractFilePath: z.string().optional(),
      companyID: z.number().optional(),
      currentStatus: z
        .enum([
          'AVAILABLE',
          'ON_DUTY',
          'ON_ROUTE',
          'ON_BREAK',
          'OFF_DUTY',
          'UNAVAILABLE',
        ])
        .optional(),
      currentVehicleID: z.number().optional(),
      email: z.email().optional(),
      employeeID: z.string().optional(),
      firstName: z.string().optional(),
      hireDate: z.string().pipe(z.coerce.date()).optional(),
      image: z.string().optional(),
      isActive: z.boolean().optional(),
      lastLogin: z.string().pipe(z.coerce.date()).optional(),
      lastName: z.string().optional(),
      licenseClass: z.string().optional(),
      licenseExpiry: z.string().pipe(z.coerce.date()).optional(),
      licenseNumber: z.string().optional(),
      password: z.string().optional(),
      phone: z.string().optional(),
      sinExpiry: z.string().pipe(z.coerce.date()).optional(),
      sinNumber: z.string().optional(),
      terminalId: z.number().optional(),
      timezone: z.string().optional(),
      userId: z.number().optional(),
    }),
    id: z.number(),
  }),
});
