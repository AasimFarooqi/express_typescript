import { z } from 'zod';

export const createTerminalSchema = z.object({
  body: z.object({
    data: z.object({
      address: z.preprocess(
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
              error: 'Address must be a non-empty string',
            },
          ),
      ),
      city: z.preprocess(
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
              error: 'City must be a non-empty string',
            },
          ),
      ),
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
      name: z.preprocess(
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
              error: 'Name must be a non-empty string',
            },
          ),
      ),
      postalCode: z.preprocess(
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
              error: 'Postal code must be a non-empty string',
            },
          ),
      ),
      province: z.preprocess(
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
              error: 'Province must be a non-empty string',
            },
          ),
      ),
    }),
  }),
});

export const updateTerminalSchema = z.object({
  body: z.object({
    data: z.object({
      address: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'Address must be a non-empty string',
        }),
      city: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'City must be a non-empty string',
        }),
      isActive: z.boolean().optional(),
      managerId: z
        .number()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val > 0, {
          error: 'Manager ID must be a positive number',
        }),
      name: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'Name must be a non-empty string',
        }),
      postalCode: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'Postal code must be a non-empty string',
        }),
      province: z
        .string()
        .nullable()
        .optional()
        .refine((val) => val === null || val === undefined || val.length > 0, {
          error: 'Province must be a non-empty string',
        }),
    }),
    id: z.number().refine((val) => val > 0, {
      error: 'Terminal ID must be a positive number',
    }),
  }),
});
