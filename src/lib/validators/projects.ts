import { z } from "zod";

export const createProjectSchema = z.object({
  userId: z.string().min(1),
  name: z.string().min(1).max(120),
  description: z.string().max(1000).optional(),
  defaultModelName: z.string().min(1)
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
