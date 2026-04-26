import { z } from "zod";

export const createDraftNoteSchema = z.object({
  projectId: z.string().min(1),
  title: z.string().min(1),
  content: z.string().min(1),
  sourceRefs: z.array(z.string()).default([]),
});

export const confirmDraftNoteSchema = z.object({
  noteId: z.string().min(1),
});
