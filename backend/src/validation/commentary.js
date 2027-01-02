import { z } from "zod";

const PG_INT_MIN = -2147483648;
const PG_INT_MAX = 2147483647;

export const listCommentaryQuerySchema = z.object({
  limit: z.coerce.number().int().positive().max(100).optional(),
});

export const createCommentarySchema = z.object({
  minutes: z.number().int().nonnegative().max(PG_INT_MAX),
  sequence: z.number().int().min(PG_INT_MIN).max(PG_INT_MAX).optional(),
  period: z.string().optional(),
  eventType: z.string().optional(),
  actor: z.string().optional(),
  team: z.string().optional(),
  message: z.string().min(1),
  metadata: z.record(z.any()).optional(),
  tags: z.array(z.string()).optional(),
});
