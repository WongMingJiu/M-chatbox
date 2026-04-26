export function buildChatPrompt(input: {
  systemInstruction: string;
  projectProfile: string;
  relevantMemory: string[];
  recentTurns: string[];
  userMessage: string;
}) {
  return [
    input.systemInstruction,
    "",
    input.projectProfile,
    "",
    "Relevant Project Memory:",
    ...input.relevantMemory,
    "",
    "Current Conversation:",
    ...input.recentTurns,
    "",
    `User: ${input.userMessage}`,
  ].join("\n");
}
