import { z } from 'zod';

export const createTerminalSchema = z.object({
  body: z.object({
    data: z.object({
      address: z.string(),
      city: z.string(),
      isActive: z.boolean().optional(),
      managerID: z.number().optional(),
      name: z.string(),
      postalCode: z.string(),
      province: z.string(),
    }),
  }),
});

export const updateTerminalSchema = z.object({
  body: z.object({
    data: z.object({
      address: z.string().optional(),
      city: z.string().optional(),
      isActive: z.boolean().optional(),
      managerID: z.number().optional(),
      name: z.string().optional(),
      postalCode: z.string().optional(),
      province: z.string().optional(),
    }),
    id: z.number(),
  }),
});

export const deleteTerminalSchema = z.object({
  body: z.object({
    id: z.number(),
  }),
});
