import {
  bindConversationModelSchema,
  createCredentialSchema,
  createProviderSchema,
} from "@/lib/validators/providers";
import { encryptSecret } from "@/lib/crypto";

export async function createProvider(
  prisma: any,
  userId: string,
  input: unknown,
) {
  const parsed = createProviderSchema.parse(input);

  return prisma.provider.create({
    data: {
      name: parsed.name,
      type: parsed.type,
      userId,
    },
  });
}

export async function createCredential(
  prisma: any,
  providerId: string,
  input: unknown,
) {
  const parsed = createCredentialSchema.parse(input);

  return prisma.credential.create({
    data: {
      providerId,
      displayName: parsed.displayName,
      encryptedSecret: encryptSecret(parsed.secret),
    },
  });
}

export async function bindConversationModel(
  prisma: any,
  input: unknown & {
    conversationId: string;
  },
) {
  const parsed = bindConversationModelSchema.parse(input);

  return prisma.conversation.update({
    where: { id: input.conversationId },
    data: {
      defaultProviderId: parsed.providerId,
      defaultModelName: parsed.modelName,
    },
  });
}
