import { describe, expect, it } from "vitest";
import { buildWorkspaceHomeData } from "@/server/workspace/workspace-home-service";

describe("buildWorkspaceHomeData", () => {
  it("returns recent conversations before recent projects", async () => {
    const data = await buildWorkspaceHomeData({
      projects: [{ id: "proj_1", name: "Alpha", updatedAt: new Date("2026-04-01") }],
      conversations: [
        {
          id: "conv_1",
          title: "Draft PRD",
          updatedAt: new Date("2026-04-02"),
          projectId: "proj_1",
        },
      ],
      files: [],
    });

    expect(data.recentConversations[0].id).toBe("conv_1");
    expect(data.recentProjects[0].id).toBe("proj_1");
  });
});
