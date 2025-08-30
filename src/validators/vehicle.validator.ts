import { z } from 'zod';

export const createVehicleSchema = z.object({
  body: z.object({
    data: z.object({
      currentOdometer: z
        .number()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val >= 0, {
          error: 'Current odometer be a non negative number',
        }),
      currentStatus: z
        .enum(['AVAILABLE', 'IN_USE', 'IN_MAINTENANCE', 'OUT_OF_SERVICE'], {
          error: 'Invalid current status',
        })
        .nullable()
        .optional(),
      cvseInspectionExpiry: z.preprocess(
        (val) => {
          if (typeof val === 'string' && val === '') {
            return null;
          }
          return val;
        },
        z
          .string()
          .pipe(z.coerce.date())
          .nullable()
          .optional()
          .refine(
            (val) => val === null || val === undefined || !isNaN(val.getTime()),
            {
              error: 'CVSE inspection must be a valid date',
            },
          ),
      ),
      fuelType: z.string().min(1, { error: 'Fuel type is required' }),
      image: z.preprocess(
        (val) => {
          if (typeof val === 'string' && val === '') {
            return null;
          }
          return val;
        },
        z
          .string()
          .nullable()
          .optional()
          .refine(
            (val) => val === undefined || val === null || val.length > 0,
            {
              error: 'Image must be a non-empty string',
            },
          ),
      ),
      insuranceExpiry: z.preprocess(
        (val) => {
          if (typeof val === 'string' && val === '') {
            return null;
          }
          return val;
        },
        z
          .string()
          .pipe(z.coerce.date())
          .nullable()
          .optional()
          .refine(
            (val) => val === null || val === undefined || !isNaN(val.getTime()),
            {
              error: 'Insurance expiry must be a valid date',
            },
          ),
      ),
      insurancePolicyNumber: z.preprocess(
        (val) => {
          if (typeof val === 'string' && val === '') {
            return null;
          }
          return val;
        },
        z
          .string()
          .nullable()
          .optional()
          .refine(
            (val) => val === undefined || val === null || val.length > 0,
            {
              error: 'Insurance policy number must be a non-empty string',
            },
          ),
      ),
      isActive: z.boolean().optional(),
      licensePlate: z.string().min(1, { error: 'License plate is required' }),
      make: z.string().min(1, { error: 'Make is required' }),
      model: z.string().min(1, { error: 'Model is required' }),
      notes: z.preprocess(
        (val) => {
          if (typeof val === 'string' && val === '') {
            return null;
          }
          return val;
        },
        z
          .string()
          .nullable()
          .optional()
          .refine(
            (val) => val === undefined || val === null || val.length > 0,
            {
              error: 'Notes must be a non-empty string',
            },
          ),
      ),
      purchaseDate: z.preprocess(
        (val) => {
          if (typeof val === 'string' && val === '') {
            return null;
          }
          return val;
        },
        z
          .string()
          .pipe(z.coerce.date())
          .nullable()
          .optional()
          .refine(
            (val) => val === null || val === undefined || !isNaN(val.getTime()),
            {
              error: 'Purchase date must be a valid date',
            },
          ),
      ),
      purchasePrice: z.preprocess(
        (val) => {
          if (typeof val === 'number' && val === 0) {
            return null;
          }
          return val;
        },
        z
          .number()
          .nullable()
          .optional()
          .refine((val) => val === null || val === undefined || val > 0, {
            error: 'Purchase price be a non negative number',
          }),
      ),
      registrationExpiry: z.preprocess(
        (val) => {
          if (typeof val === 'string' && val === '') {
            return null;
          }
          return val;
        },
        z
          .string()
          .pipe(z.coerce.date())
          .nullable()
          .optional()
          .refine(
            (val) => val === null || val === undefined || !isNaN(val.getTime()),
            {
              error: 'Registration expiry must be a valid date',
            },
          ),
      ),
      terminalId: z.number({ error: 'Terminal Id is required' }),
      typeId: z.preprocess(
        (val) => {
          if (typeof val === 'number' && val === 0) {
            return null;
          }
          return val;
        },
        z
          .number()
          .nullable()
          .optional()
          .refine((val) => val === null || val === undefined || val >= 0, {
            error: 'Type id be a non negative number',
          }),
      ),
      vin: z.string().min(1, { error: 'VIN is required' }),
      year: z.number().min(1886, { error: 'Year must be 1886 or later' }),
    }),
  }),
});

export const updateVehicleSchema = z.object({
  body: z.object({
    data: z.object({
      currentOdometer: z
        .number()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val >= 0, {
          error: 'Current odometer must be a non-negative number',
        }),
      currentStatus: z
        .enum(['AVAILABLE', 'IN_USE', 'IN_MAINTENANCE', 'OUT_OF_SERVICE'], {
          error: 'Invalid current status',
        })
        .nullable()
        .optional(),
      cvseInspectionExpiry: z.preprocess(
        (val) => {
          if (typeof val === 'string' && val === '') {
            return null;
          }
          return val;
        },
        z
          .string()
          .pipe(z.coerce.date())
          .nullable()
          .optional()
          .refine(
            (val) => val === null || val === undefined || !isNaN(val.getTime()),
            {
              error: 'CVSE inspection must be a valid date',
            },
          ),
      ),
      fuelType: z.preprocess(
        (val) => {
          if (typeof val === 'string' && val === '') {
            return null;
          }
          return val;
        },
        z
          .string()
          .nullable()
          .optional()
          .refine(
            (val) => val === undefined || val === null || val.length > 0,
            {
              error: 'Fuel type must be a non-empty string',
            },
          ),
      ),
      image: z.preprocess(
        (val) => {
          if (typeof val === 'string' && val === '') {
            return null;
          }
          return val;
        },
        z
          .string()
          .nullable()
          .optional()
          .refine(
            (val) => val === undefined || val === null || val.length > 0,
            {
              error: 'Image must be a non-empty string',
            },
          ),
      ),
      insuranceExpiry: z.preprocess(
        (val) => {
          if (typeof val === 'string' && val === '') {
            return null;
          }
          return val;
        },
        z
          .string()
          .pipe(z.coerce.date())
          .nullable()
          .optional()
          .refine(
            (val) => val === null || val === undefined || !isNaN(val.getTime()),
            {
              error: 'Insurance expiry must be a valid date',
            },
          ),
      ),
      insurancePolicyNumber: z.preprocess(
        (val) => {
          if (typeof val === 'string' && val === '') {
            return null;
          }
          return val;
        },
        z
          .string()
          .nullable()
          .optional()
          .refine(
            (val) => val === undefined || val === null || val.length > 0,
            {
              error: 'Insurance policy number must be a non-empty string',
            },
          ),
      ),
      isActive: z.boolean().optional(),
      licensePlate: z
        .string()
        .optional()
        .refine((val) => val === undefined || val.length > 0, {
          error: 'License plate must be a non-empty string',
        }),
      make: z
        .string()
        .optional()
        .refine((val) => val === undefined || val.length > 0, {
          error: 'Make must be a non-empty string',
        }),
      model: z
        .string()
        .optional()
        .refine((val) => val === undefined || val.length > 0, {
          error: 'Model must be a non-empty string',
        }),
      notes: z.preprocess(
        (val) => {
          if (typeof val === 'string' && val === '') {
            return null;
          }
          return val;
        },
        z
          .string()
          .nullable()
          .optional()
          .refine(
            (val) => val === undefined || val === null || val.length > 0,
            {
              error: 'Notes must be a non-empty string',
            },
          ),
      ),
      purchaseDate: z.preprocess(
        (val) => {
          if (typeof val === 'string' && val === '') {
            return null;
          }
          return val;
        },
        z
          .string()
          .pipe(z.coerce.date())
          .nullable()
          .optional()
          .refine(
            (val) => val === null || val === undefined || !isNaN(val.getTime()),
            {
              error: 'Purchase date must be a valid date',
            },
          ),
      ),
      purchasePrice: z.preprocess(
        (val) => {
          if (typeof val === 'number' && val === 0) {
            return null;
          }
          return val;
        },
        z
          .number()
          .nullable()
          .optional()
          .refine((val) => val === null || val === undefined || val > 0, {
            error: 'Purchase price be a non negative number',
          }),
      ),
      registrationExpiry: z.preprocess(
        (val) => {
          if (typeof val === 'string' && val === '') {
            return null;
          }
          return val;
        },
        z
          .string()
          .pipe(z.coerce.date())
          .nullable()
          .optional()
          .refine(
            (val) => val === null || val === undefined || !isNaN(val.getTime()),
            {
              error: 'Registration expiry must be a valid date',
            },
          ),
      ),
      terminalId: z.number({ error: 'Terminal Id is required' }),
      typeId: z.preprocess(
        (val) => {
          if (typeof val === 'number' && val === 0) {
            return null;
          }
          return val;
        },
        z
          .number()
          .nullable()
          .optional()
          .refine((val) => val === null || val === undefined || val >= 0, {
            error: 'Type id be a non negative number',
          }),
      ),
      vin: z
        .string()
        .optional()
        .refine((val) => val === undefined || val.length > 0, {
          error: 'VIN must be a non-empty string',
        }),
      year: z
        .number()
        .min(1886, { error: 'Year must be 1886 or later' })
        .optional(),
    }),
    id: z.number().refine((val) => val > 0, {
      error: 'Vehicle ID must be a positive number',
    }),
  }),
});
