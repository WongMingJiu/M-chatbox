import { z } from "zod";

export const chatRequestSchema = z.object({
  conversationId: z.string().min(1),
  providerId: z.string().min(1),
  modelName: z.string().min(1),
  message: z.string().min(1),
});
