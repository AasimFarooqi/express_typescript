import { z } from 'zod';

export const createTerminalSchema = z.object({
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
      isActive: z.boolean().nullable().optional(),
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
      isActive: z.boolean().nullable().optional(),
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
