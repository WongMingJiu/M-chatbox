import { describe, expect, it } from "vitest";
import { buildProjectPageData } from "@/server/projects/project-page-service";

describe("buildProjectPageData", () => {
  it("keeps the active conversation in the center and sidebars as support context", async () => {
    const data = await buildProjectPageData({
      project: { id: "proj_1", name: "Alpha" },
      conversations: [{ id: "conv_1", title: "Draft PRD" }],
      notes: [{ id: "note_1", title: "Summary" }],
      files: [{ id: "file_1", name: "brief.pdf" }],
    });

    expect(data.sidebarConversations).toHaveLength(1);
    expect(data.context.notes[0].title).toBe("Summary");
  });
});
