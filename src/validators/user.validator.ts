import { z } from 'zod';

export const createUserSchema = z.object({
  body: z.object({
    data: z.strictObject({
      companyId: z.preprocess(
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
            error: 'Company Id must be a positive number',
          }),
      ),
      email: z.email({ error: 'Invalid email address' }),
      firstName: z.string().min(1, { error: 'First name is required' }),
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
      password: z
        .string()
        .min(6, { error: 'Password is must be six characters long' }),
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
      tokenVersion: z
        .number()
        .optional()
        .refine((val) => val === undefined || val >= 0, {
          error: 'Token version must be a non-negative number',
        }),
    }),
  }),
});

export const updateUserSchema = z.object({
  body: z.object({
    data: z.strictObject({
      companyId: z
        .number()
        .nullable()
        .optional()
        .refine((val) => val === undefined || val === null || val > 0, {
          error: 'Company Id must be a positive number',
        }),
      email: z.email({ error: 'Invalid email address' }).optional(),
      firstName: z
        .string()
        .optional()
        .refine((val) => val === undefined || val.length > 0, {
          error: 'First name be a non-empty string',
        }),
      image: z.preprocess(
        (val) => {
          if (typeof val === 'string' && val === '') {
            return null;
          } else {
            return val;
          }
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
      lastName: z
        .string()
        .optional()
        .refine((val) => val === undefined || val.length > 0, {
          error: 'Last name be a non-empty string',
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
      tokenVersion: z
        .number()
        .optional()
        .refine((val) => val === undefined || val >= 0, {
          error: 'Token version must be a non-negative number',
        }),
    }),
    id: z.number().refine((val) => val > 0, {
      error: 'User ID must be a positive number',
    }),
  }),
});
