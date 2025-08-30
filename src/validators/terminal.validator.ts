import { z } from 'zod';

export const createTerminalSchema = z.object({
  body: z.object({
    data: z.object({
      address: z.string().min(1, { error: 'Address is required' }),
      city: z.string().min(1, { error: 'City is required' }),
      isActive: z.boolean().optional(),
      managerId: z.preprocess(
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
            error: 'Manager Id must be a positive number',
          }),
      ),
      name: z.string().min(1, { error: 'Name is required' }),
      postalCode: z.string().min(1, { error: 'Postal code is required' }),
      province: z.string().min(1, { error: 'Province is required' }),
    }),
  }),
});

export const updateTerminalSchema = z.object({
  body: z.object({
    data: z.object({
      address: z
        .string()
        .optional()
        .refine((val) => val === undefined || val.length > 0, {
          error: 'Address must be a non-empty string',
        }),
      city: z
        .string()
        .optional()
        .refine((val) => val === undefined || val.length > 0, {
          error: 'City must be a non-empty string',
        }),
      isActive: z.boolean().optional(),
      managerId: z.preprocess(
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
            error: 'Manager Id must be a positive number',
          }),
      ),
      name: z
        .string()
        .optional()
        .refine((val) => val === undefined || val.length > 0, {
          error: 'Name must be a non-empty string',
        }),
      postalCode: z
        .string()
        .optional()
        .refine((val) => val === undefined || val.length > 0, {
          error: 'Postal code must be a non-empty string',
        }),
      province: z
        .string()
        .optional()
        .refine((val) => val === undefined || val.length > 0, {
          error: 'Province must be a non-empty string',
        }),
    }),
    id: z.number().refine((val) => val > 0, {
      error: 'Terminal ID must be a positive number',
    }),
  }),
});
