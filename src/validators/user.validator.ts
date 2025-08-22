import { z } from 'zod';

export const createUserSchema = z.object({
  body: z.object({
    data: z.object({
      email: z.email(),
      firstName: z.string(),
      image: z.string().optional(),
      isActive: z.boolean().optional(),
      lastLogin: z.string().pipe(z.coerce.date()).optional(),
      lastName: z.string(),
      passwordHash: z.string(),
      phone: z.string().optional(),
      roleID: z.number(),
      timezone: z.string().optional(),
      tokenVersion: z.number().optional(),
    }),
  }),
});

export const updateUserSchema = z.object({
  body: z.object({
    data: z.object({
      companyID: z.number().optional(),
      email: z.email().optional(),
      firstName: z.string().optional(),
      image: z.string().optional(),
      isActive: z.boolean().optional(),
      lastLogin: z.string().pipe(z.coerce.date()).optional(),
      lastName: z.string().optional(),
      passwordHash: z.string().optional(),
      phone: z.string().optional(),
      roleID: z.number().optional(),
      timezone: z.string().optional(),
      tokenVersion: z.number().optional(),
    }),
    id: z.number(),
  }),
});
