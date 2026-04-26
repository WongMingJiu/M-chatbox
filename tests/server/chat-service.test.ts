import { describe, expect, it } from "vitest";
import { buildChatPrompt } from "@/server/chat/prompt-builder";

describe("buildChatPrompt", () => {
  it("combines project profile, project memory, and recent turns", () => {
    const prompt = buildChatPrompt({
      systemInstruction: "You are an AI workspace assistant.",
      projectProfile: "Project: Alpha",
      relevantMemory: ["Note: confirmed summary"],
      recentTurns: ["user: continue the draft"],
      userMessage: "Write the next section",
    });

    expect(prompt).toContain("Project: Alpha");
    expect(prompt).toContain("Note: confirmed summary");
    expect(prompt).toContain("Write the next section");
  });
});
