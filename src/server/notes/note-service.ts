import {
  confirmDraftNoteSchema,
  createDraftNoteSchema,
} from "@/lib/validators/notes";

export async function createDraftNote(prisma: any, input: unknown) {
  const parsed = createDraftNoteSchema.parse(input);

  return prisma.note.create({
    data: {
      projectId: parsed.projectId,
      title: parsed.title,
      content: parsed.content,
      status: "draft",
      sourceRefs: parsed.sourceRefs,
    },
  });
}

export async function confirmDraftNote(prisma: any, input: unknown) {
  const parsed = confirmDraftNoteSchema.parse(input);

  return prisma.note.update({
    where: {
      id: parsed.noteId,
      status: "draft",
    },
    data: {
      status: "published",
    },
  });
}
