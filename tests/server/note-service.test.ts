import { describe, expect, it, vi } from "vitest";
import { confirmDraftNote } from "@/server/notes/note-service";

describe("confirmDraftNote", () => {
  it("only publishes notes that are still drafts", async () => {
    const prisma = {
      note: {
        update: vi.fn().mockResolvedValue({ id: "note_1", status: "published" }),
      },
    } as never;

    const result = await confirmDraftNote(prisma, { noteId: "note_1" });

    expect(prisma.note.update).toHaveBeenCalledWith({
      where: { id: "note_1", status: "draft" },
      data: { status: "published" },
    });
    expect(result.status).toBe("published");
  });
});
