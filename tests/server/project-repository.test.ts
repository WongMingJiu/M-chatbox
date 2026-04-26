import { describe, expect, it, vi } from "vitest";
import { createProject } from "@/server/projects/project-repository";

describe("createProject", () => {
  it("creates a project and seeds the first conversation", async () => {
    const prisma = {
      project: {
        create: vi.fn().mockResolvedValue({
          id: "proj_1",
          name: "Inbox",
          conversations: [{ id: "conv_1", title: "New Chat" }]
        })
      }
    } as never;

    const result = await createProject(prisma, {
      userId: "user_1",
      name: "Inbox",
      description: "Personal workspace",
      defaultModelName: "gpt-4.1-mini"
    });

    expect(prisma.project.create).toHaveBeenCalledOnce();
    expect(result.conversations[0].title).toBe("New Chat");
  });
});
