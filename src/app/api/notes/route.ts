import { createDraftNoteSchema } from "@/lib/validators/notes";
import { db } from "@/lib/db";
import { createDraftNote } from "@/server/notes/note-service";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = createDraftNoteSchema.parse({
    ...body,
    sourceRefs: body.sourceRefs ?? [],
  });
  const note = await createDraftNote(db, parsed);

  return Response.json(
    {
      ok: true,
      note,
    },
    { status: 201 },
  );
}
