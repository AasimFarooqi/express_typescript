import { z } from 'zod';

export const createVehicleSchema = z.object({
  body: z.object({
    data: z.object({
      currentOdometer: z.number().optional(),
      currentStatus: z
        .enum(['Available', 'InUse', 'InMaintenance', 'OutOfService'])
        .optional(),
      cvseInspectionExpiry: z.string().pipe(z.coerce.date()).optional(),
      fuelType: z.string(),
      insuranceExpiry: z.string().pipe(z.coerce.date()).optional(),
      insurancePolicyNumber: z.string().optional(),
      licensePlate: z.string(),
      make: z.string(),
      model: z.string(),
      notes: z.string().optional(),
      purchaseDate: z.string().pipe(z.coerce.date()).optional(),
      purchasePrice: z.number().optional(),
      registrationExpiry: z.string().pipe(z.coerce.date()).optional(),
      terminalID: z.number(),
      typeID: z.number().optional(),
      vin: z.string(),
      year: z.number().min(1886),
    }),
  }),
});

export const updateVehicleSchema = z.object({
  body: z.object({
    data: z.object({
      currentOdometer: z.number().optional(),
      currentStatus: z
        .enum(['Available', 'InUse', 'InMaintenance', 'OutOfService'])
        .optional(),
      cvseInspectionExpiry: z.string().pipe(z.coerce.date()).optional(),
      fuelType: z.string().optional(),
      insuranceExpiry: z.string().pipe(z.coerce.date()).optional(),
      insurancePolicyNumber: z.string().optional(),
      isActive: z.boolean().optional(),
      licensePlate: z.string().optional(),
      make: z.string().optional(),
      model: z.string().optional(),
      notes: z.string().optional(),
      purchaseDate: z.string().pipe(z.coerce.date()).optional(),
      purchasePrice: z.number().optional(),
      registrationExpiry: z.string().pipe(z.coerce.date()).optional(),
      terminalID: z.number().optional(),
      typeID: z.number().optional(),
      vin: z.string().optional(),
      year: z.number().min(1886).optional(),
    }),
    id: z.number(),
  }),
});

export const deleteVehicleSchema = z.object({
  body: z.object({
    id: z.number(),
  }),
});
