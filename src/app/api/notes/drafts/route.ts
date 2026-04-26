import { createDraftNoteSchema } from "@/lib/validators/notes";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = createDraftNoteSchema.parse({
    ...body,
    sourceRefs: body.sourceRefs ?? [],
  });

  return Response.json(
    {
      ok: true,
      draft: {
        ...parsed,
        status: "draft",
      },
    },
    { status: 201 },
  );
}
