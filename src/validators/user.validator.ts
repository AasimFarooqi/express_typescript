import { z } from 'zod';

export const getUserByIdSchema = z.object({
  body: z.object({
    id: z.number(),
  }),
});

export const updateUserSchema = z.object({
  body: z.object({
    data: z.object({
      tokenVersion: z.number().optional(),
    }),
    id: z.number(),
  }),
});
