import { z } from 'zod';

export const createVehicleSchema = z.object({
  body: z.object({
    data: z.object({
      currentOdometer: z.number().optional(),
      currentStatus: z
        .enum(['Available', 'InUse', 'InMaintenance', 'OutOfService'])
        .optional(),
      cvseInspectionExpiry: z.date().optional(),
      fuelType: z.string(),
      insuranceExpiry: z.date().optional(),
      insurancePolicyNumber: z.string().optional(),
      licensePlate: z.string(),
      make: z.string(),
      model: z.string(),
      notes: z.string().optional(),
      purchaseDate: z.date().optional(),
      purchasePrice: z.number().optional(),
      registrationExpiry: z.date().optional(),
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
      cvseInspectionExpiry: z.date().optional(),
      fuelType: z.string().optional(),
      insuranceExpiry: z.date().optional(),
      insurancePolicyNumber: z.string().optional(),
      isActive: z.boolean().optional(),
      licensePlate: z.string().optional(),
      make: z.string().optional(),
      model: z.string().optional(),
      notes: z.string().optional(),
      purchaseDate: z.date().optional(),
      purchasePrice: z.number().optional(),
      registrationExpiry: z.date().optional(),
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
