import { db } from "@/lib/db";
import { confirmDraftNote } from "@/server/notes/note-service";

export async function POST(
  _: Request,
  { params }: { params: Promise<{ noteId: string }> },
) {
  const { noteId } = await params;
  const note = await confirmDraftNote(db, { noteId });

  return Response.json({
    ok: true,
    note,
  });
}
