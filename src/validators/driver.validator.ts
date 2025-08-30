import { z } from 'zod';

export const createDriverSchema = z.object({
  body: z.object({
    data: z.object({
      abstractFilePath: z.preprocess(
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
            (val) => val === null || val === undefined || val.length > 0,
            {
              error: 'Abstract file path must be a non-empty string',
            },
          ),
      ),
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
      currentVehicleId: z.preprocess(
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
            error: 'Current vehicle Id must be a positive number',
          }),
      ),
      email: z.email({ error: 'Invalid email address' }),
      firstName: z.string().min(1, { error: 'First name is required' }),
      hireDate: z.preprocess(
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
              error: 'Hire date must be a valid date',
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
      isActive: z.boolean().optional(),
      lastLogin: z.preprocess(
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
              error: 'Last login must be a valid date',
            },
          ),
      ),
      lastName: z.string().min(1, { error: 'Last name is required' }),
      licenseClass: z.string().min(1, { error: 'License class is required' }),
      licenseExpiry: z
        .string()
        .pipe(z.coerce.date())
        .refine((val) => !isNaN(val.getTime()), {
          error: 'License expiry must be a valid date',
        }),
      licenseNumber: z.string().min(1, { error: 'License number is required' }),
      password: z
        .string()
        .min(6, { error: 'Password must be six characters long' }),
      phone: z.preprocess(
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
              error: 'Phone must be a non-empty string',
            },
          ),
      ),
      sinExpiry: z.preprocess(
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
              error: 'SIN expiry must be a valid date',
            },
          ),
      ),
      sinNumber: z.string().min(1, { error: 'SIN number is required' }),
      terminalId: z.number({ error: 'Terminal Id is required' }),
      timezone: z.preprocess(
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
              error: 'Timezone must be a non-empty string',
            },
          ),
      ),
    }),
  }),
});

export const updateDriverSchema = z.object({
  body: z.object({
    data: z.strictObject({
      abstractFilePath: z.preprocess(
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
            (val) => val === null || val === undefined || val.length > 0,
            {
              error: 'Abstract file path must be a non-empty string',
            },
          ),
      ),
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
      currentVehicleId: z.preprocess(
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
            error: 'Current vehicle Id must be a positive number',
          }),
      ),
      email: z
        .string()
        .optional()
        .refine((val) => val === undefined || val.length > 0, {
          error: 'Email must be a non-empty string',
        }),
      firstName: z
        .string()
        .optional()
        .refine((val) => val === undefined || val.length > 0, {
          error: 'First name must be a non-empty string',
        }),
      hireDate: z.preprocess(
        (val) => {
          if (val === '' || val === null || val === undefined) {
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
              error: 'Hire date must be a valid date',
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
      isActive: z.boolean().optional(),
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
        .optional()
        .refine((val) => val === undefined || val.length > 0, {
          error: 'Last name must be a non-empty string',
        }),
      licenseClass: z
        .string()
        .optional()
        .refine((val) => val === undefined || val.length > 0, {
          error: 'License class must be a non-empty string',
        }),
      licenseExpiry: z
        .string()
        .pipe(z.coerce.date())
        .optional()
        .refine((val) => val === undefined || !isNaN(val.getTime()), {
          error: 'License expiry must be a valid date',
        }),
      licenseNumber: z
        .string()
        .optional()
        .refine((val) => val === undefined || val.length > 0, {
          error: 'License number must be a non-empty string',
        }),
      phone: z.preprocess(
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
              error: 'Phone must be a non-empty string',
            },
          ),
      ),
      sinExpiry: z.preprocess(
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
              error: 'SIN expiry must be a valid date',
            },
          ),
      ),
      sinNumber: z
        .string()
        .optional()
        .refine((val) => val === undefined || val.length > 0, {
          error: 'SIN number must be a non-empty string',
        }),
      terminalId: z
        .number()
        .optional()
        .refine((val) => val === undefined || val > 0, {
          error: 'Terminal Id must be a positive number',
        }),
      timezone: z.preprocess(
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
              error: 'Timezone must be a non-empty string',
            },
          ),
      ),
    }),
    id: z.number().refine((val) => val > 0, {
      error: 'Driver Id must be a positive number',
    }),
  }),
});
