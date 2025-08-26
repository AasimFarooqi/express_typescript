import { z } from 'zod';

export const createDriverSchema = z.object({
  body: z.object({
    data: z.object({
      abstractFilePath: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'Abstract file path must be a non-empty string',
        }),
      currentStatus: z
        .enum(
          [
            'AVAILABLE',
            'ON_DUTY',
            'ON_ROUTE',
            'ON_BREAK',
            'OFF_DUTY',
            'UNAVAILABLE',
          ],
          {
            error: 'Invalid current status',
          },
        )
        .nullable()
        .optional(),
      currentVehicleID: z
        .number()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val > 0, {
          error: 'Current vehicle ID must be a positive number',
        }),
      email: z.email({ error: 'Invalid email address' }),
      employeeID: z.string().min(1, { error: 'Employee ID is required' }),
      firstName: z.string().min(1, { error: 'First name is required' }),
      hireDate: z
        .string()
        .pipe(z.coerce.date())
        .nullable()
        .optional()
        .refine(
          (val) => val === null || val === undefined || !isNaN(val.getTime()),
          {
            error: 'Hire date must be a valid date',
          },
        ),
      image: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'Image must be a non-empty string',
        }),
      isActive: z.boolean().nullable().optional(),
      lastLogin: z
        .string()
        .pipe(z.coerce.date())
        .nullable()
        .optional()
        .refine(
          (val) => val === null || val === undefined || !isNaN(val.getTime()),
          {
            error: 'Last login must be a valid date',
          },
        ),
      lastName: z.string().min(1, { error: 'Last name is required' }),
      licenseClass: z.string().min(1, { error: 'License class is required' }),
      licenseExpiry: z
        .string()
        .pipe(z.coerce.date())
        .nullable()
        .optional()
        .refine(
          (val) => val === null || val === undefined || !isNaN(val.getTime()),
          {
            error: 'License expiry must be a valid date',
          },
        ),
      licenseNumber: z.string().min(1, { error: 'License number is required' }),
      password: z.string().min(1, { error: 'Password is required' }),
      phone: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'Phone must be a non-empty string',
        }),
      sinExpiry: z
        .string()
        .pipe(z.coerce.date())
        .nullable()
        .optional()
        .refine(
          (val) => val === null || val === undefined || !isNaN(val.getTime()),
          {
            error: 'SIN expiry must be a valid date',
          },
        ),
      sinNumber: z.string().min(1, { error: 'SIN number is required' }),
      terminalId: z
        .number()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val > 0, {
          error: 'Terminal ID must be a positive number',
        }),
      timezone: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'Timezone must be a non-empty string',
        }),
      userId: z
        .number()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val > 0, {
          error: 'User ID must be a positive number',
        }),
    }),
  }),
});

export const updateDriverSchema = z.object({
  body: z.object({
    data: z.object({
      abstractFilePath: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'Abstract file path must be a non-empty string',
        }),
      currentStatus: z
        .enum(
          [
            'AVAILABLE',
            'ON_DUTY',
            'ON_ROUTE',
            'ON_BREAK',
            'OFF_DUTY',
            'UNAVAILABLE',
          ],
          {
            error: 'Invalid current status',
          },
        )
        .nullable()
        .optional(),
      currentVehicleID: z
        .number()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val > 0, {
          error: 'Current vehicle ID must be a positive number',
        }),
      email: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'Email must be a non-empty string',
        }),
      employeeID: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'Employee ID must be a non-empty string',
        }),
      firstName: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'First name must be a non-empty string',
        }),
      hireDate: z
        .string()
        .pipe(z.coerce.date())
        .nullable()
        .optional()
        .refine(
          (val) => val === null || val === undefined || !isNaN(val.getTime()),
          {
            error: 'Hire date must be a valid date',
          },
        ),
      image: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'Image must be a non-empty string',
        }),
      isActive: z.boolean().nullable().optional(),
      lastLogin: z
        .string()
        .pipe(z.coerce.date())
        .nullable()
        .optional()
        .refine(
          (val) => val === null || val === undefined || !isNaN(val.getTime()),
          {
            error: 'Last login must be a valid date',
          },
        ),
      lastName: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'Last name must be a non-empty string',
        }),
      licenseClass: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'License class must be a non-empty string',
        }),
      licenseExpiry: z
        .string()
        .pipe(z.coerce.date())
        .nullable()
        .optional()
        .refine(
          (val) => val === null || val === undefined || !isNaN(val.getTime()),
          {
            error: 'License expiry must be a valid date',
          },
        ),
      licenseNumber: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'License number must be a non-empty string',
        }),
      password: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'Password must be a non-empty string',
        }),
      phone: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'Phone must be a non-empty string',
        }),
      sinExpiry: z
        .string()
        .pipe(z.coerce.date())
        .nullable()
        .optional()
        .refine(
          (val) => val === null || val === undefined || !isNaN(val.getTime()),
          {
            error: 'SIN expiry must be a valid date',
          },
        ),
      sinNumber: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'SIN number must be a non-empty string',
        }),
      terminalId: z
        .number()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val > 0, {
          error: 'Terminal ID must be a positive number',
        }),
      timezone: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'Timezone must be a non-empty string',
        }),
      userId: z
        .number()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val > 0, {
          error: 'User ID must be a positive number',
        }),
    }),
    id: z.number().refine((val) => val > 0, {
      error: 'Driver ID must be a positive number',
    }),
  }),
});
