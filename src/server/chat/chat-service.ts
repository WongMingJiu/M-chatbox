export async function sendChatMessage(
  deps: {
    saveUserMessage: (content: string) => Promise<void>;
    saveAssistantMessage: (
      content: string,
      meta: { providerId: string; modelName: string },
    ) => Promise<void>;
    callModel: (prompt: string) => Promise<string>;
  },
  input: {
    prompt: string;
    providerId: string;
    modelName: string;
    message: string;
  },
) {
  await deps.saveUserMessage(input.message);
  const reply = await deps.callModel(input.prompt);
  await deps.saveAssistantMessage(reply, {
    providerId: input.providerId,
    modelName: input.modelName,
  });
  return reply;
}
