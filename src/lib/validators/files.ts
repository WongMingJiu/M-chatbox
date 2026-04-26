import { z } from "zod";

export const uploadFileSchema = z.object({
  projectId: z.string().min(1),
  filename: z.string().min(1),
});
