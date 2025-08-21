import { z } from 'zod';

export const updateUserSchema = z.object({
  body: z.object({
    data: z.object({
      tokenVersion: z.number().optional(),
    }),
    id: z.number(),
  }),
});
