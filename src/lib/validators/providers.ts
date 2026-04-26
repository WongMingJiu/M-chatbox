import { z } from "zod";

export const createProviderSchema = z.object({
  name: z.string().min(1).max(80),
  type: z.enum(["openai", "anthropic", "google", "openrouter"]),
});

export const createCredentialSchema = z.object({
  displayName: z.string().min(1).max(80),
  secret: z.string().min(1),
});

export const bindConversationModelSchema = z.object({
  providerId: z.string().min(1),
  modelName: z.string().min(1),
});
